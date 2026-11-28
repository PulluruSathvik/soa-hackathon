package com.evcharging.tariffservice.controller;

import com.evcharging.tariffservice.entity.TariffHistory;
import com.evcharging.tariffservice.entity.TariffPolicy;
import com.evcharging.tariffservice.repository.TariffHistoryRepository;
import com.evcharging.tariffservice.repository.TariffPolicyRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tariffs")
public class TariffController {

    private final TariffPolicyRepository policyRepository;
    private final TariffHistoryRepository historyRepository;

    public TariffController(TariffPolicyRepository policyRepository, TariffHistoryRepository historyRepository) {
        this.policyRepository = policyRepository;
        this.historyRepository = historyRepository;
    }

    @GetMapping
    public List<TariffPolicy> getAllPolicies() {
        return policyRepository.findAll();
    }

    @GetMapping("/station/{stationId}")
    public ResponseEntity<Map<String, Object>> getEffectiveTariffForStation(@PathVariable Long stationId) {
        TariffPolicy policy = policyRepository.findFirstByStationIdAndActiveTrue(stationId)
                .orElseGet(() -> {
                    TariffPolicy fallback = new TariffPolicy();
                    fallback.setStationId(stationId);
                    fallback.setStationName("Station #" + stationId);
                    fallback.setPolicyName("Standard Dynamic Policy");
                    fallback.setBaseRatePerKwh(12.0);
                    fallback.setPeakRatePerKwh(15.5);
                    fallback.setOffPeakRatePerKwh(9.5);
                    fallback.setPeakStartHour(18);
                    fallback.setPeakEndHour(22);
                    fallback.setDemandMultiplier(1.0);
                    return fallback;
                });

        int hour = LocalTime.now().getHour();
        boolean isPeak = policy.getPeakStartHour() != null && policy.getPeakEndHour() != null
                && hour >= policy.getPeakStartHour() && hour <= policy.getPeakEndHour();
        double rawRate = isPeak ? policy.getPeakRatePerKwh() : policy.getOffPeakRatePerKwh();
        double effectiveRate = Math.round(rawRate * (policy.getDemandMultiplier() != null ? policy.getDemandMultiplier() : 1.0) * 100.0) / 100.0;

        Map<String, Object> response = new HashMap<>();
        response.put("policy", policy);
        response.put("isPeakHour", isPeak);
        response.put("effectiveRatePerKwh", effectiveRate);
        response.put("providedToBillingService", true);
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public TariffPolicy saveOrUpdatePolicy(@RequestBody TariffPolicy incoming) {
        TariffPolicy existing = policyRepository.findFirstByStationIdAndActiveTrue(incoming.getStationId()).orElse(null);

        Double prevBase = existing != null ? existing.getBaseRatePerKwh() : 0.0;
        Double prevPeak = existing != null ? existing.getPeakRatePerKwh() : 0.0;

        TariffPolicy target = existing != null ? existing : new TariffPolicy();
        target.setStationId(incoming.getStationId());
        target.setStationName(incoming.getStationName());
        target.setPolicyName(incoming.getPolicyName() != null ? incoming.getPolicyName() : "Dynamic Demand Policy");
        target.setBaseRatePerKwh(incoming.getBaseRatePerKwh());
        target.setPeakRatePerKwh(incoming.getPeakRatePerKwh());
        target.setOffPeakRatePerKwh(incoming.getOffPeakRatePerKwh());
        target.setPeakStartHour(incoming.getPeakStartHour() != null ? incoming.getPeakStartHour() : 18);
        target.setPeakEndHour(incoming.getPeakEndHour() != null ? incoming.getPeakEndHour() : 22);
        target.setDemandMultiplier(incoming.getDemandMultiplier() != null ? incoming.getDemandMultiplier() : 1.0);
        target.setActive(true);
        target.setUpdatedAt(LocalDateTime.now());

        TariffPolicy saved = policyRepository.save(target);

        TariffHistory history = new TariffHistory();
        history.setTariffPolicyId(saved.getId());
        history.setStationId(saved.getStationId());
        history.setStationName(saved.getStationName());
        history.setPreviousBaseRate(prevBase);
        history.setNewBaseRate(saved.getBaseRatePerKwh());
        history.setPreviousPeakRate(prevPeak);
        history.setNewPeakRate(saved.getPeakRatePerKwh());
        history.setReason(existing != null ? "Policy rate updated by operator" : "Initial station tariff policy created");
        history.setChangedAt(LocalDateTime.now());
        historyRepository.save(history);

        return saved;
    }

    @PutMapping("/{id}/multiplier")
    public ResponseEntity<TariffPolicy> updateDemandMultiplier(
            @PathVariable Long id,
            @RequestParam Double multiplier,
            @RequestParam(defaultValue = "Dynamic electricity demand adjustment") String reason) {
        return policyRepository.findById(id).map(policy -> {
            Double prevBase = policy.getBaseRatePerKwh();
            Double prevPeak = policy.getPeakRatePerKwh();
            policy.setDemandMultiplier(multiplier);
            policy.setUpdatedAt(LocalDateTime.now());
            TariffPolicy saved = policyRepository.save(policy);

            TariffHistory history = new TariffHistory();
            history.setTariffPolicyId(saved.getId());
            history.setStationId(saved.getStationId());
            history.setStationName(saved.getStationName());
            history.setPreviousBaseRate(prevBase);
            history.setNewBaseRate(saved.getBaseRatePerKwh());
            history.setPreviousPeakRate(prevPeak);
            history.setNewPeakRate(saved.getPeakRatePerKwh());
            history.setReason(reason + " (Multiplier: " + multiplier + "x)");
            history.setChangedAt(LocalDateTime.now());
            historyRepository.save(history);

            return ResponseEntity.ok(saved);
        }).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/history")
    public List<TariffHistory> getTariffHistory() {
        return historyRepository.findAllByOrderByChangedAtDesc();
    }
}
