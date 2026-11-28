package com.evcharging.energymonitoring.controller;

import com.evcharging.energymonitoring.entity.EnergyTelemetryRecord;
import com.evcharging.energymonitoring.repository.EnergyTelemetryRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/energy")
public class EnergyMonitoringController {

    private final EnergyTelemetryRepository repository;

    public EnergyMonitoringController(EnergyTelemetryRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/telemetry")
    public List<EnergyTelemetryRecord> getAllTelemetry() {
        return repository.findAllByOrderByRecordedAtDesc();
    }

    @PostMapping("/telemetry")
    public EnergyTelemetryRecord recordTelemetry(@RequestBody EnergyTelemetryRecord record) {
        boolean anomaly = false;
        StringBuilder reason = new StringBuilder();

        if (record.getVoltageV() != null && (record.getVoltageV() < 360.0 || record.getVoltageV() > 440.0)) {
            anomaly = true;
            reason.append("Voltage fluctuation detected (").append(record.getVoltageV()).append(" V). ");
        }
        if (record.getPowerKw() != null && record.getPowerKw() > 180.0) {
            anomaly = true;
            reason.append("Abnormal power spike (").append(record.getPowerKw()).append(" kW). ");
        }
        if (record.getFrequencyHz() != null && (record.getFrequencyHz() < 49.7 || record.getFrequencyHz() > 50.3)) {
            anomaly = true;
            reason.append("Grid frequency drift (").append(record.getFrequencyHz()).append(" Hz). ");
        }

        record.setAnomalyDetected(anomaly);
        record.setAnomalyReason(anomaly ? reason.toString().trim() : "Nominal operating parameters");
        record.setRecordedAt(LocalDateTime.now());
        return repository.save(record);
    }

    @GetMapping("/anomalies")
    public List<EnergyTelemetryRecord> getAnomalies() {
        return repository.findByAnomalyDetectedTrueOrderByRecordedAtDesc();
    }

    @GetMapping("/reports")
    public Map<String, Object> generateEnergyReport() {
        List<EnergyTelemetryRecord> all = repository.findAll();
        double totalEnergyKwh = all.stream().mapToDouble(r -> r.getEnergyKwh() != null ? r.getEnergyKwh() : 0.0).sum();
        double avgPowerKw = all.isEmpty() ? 0.0 : all.stream().mapToDouble(r -> r.getPowerKw() != null ? r.getPowerKw() : 0.0).average().orElse(0.0);
        long anomalyCount = all.stream().filter(r -> Boolean.TRUE.equals(r.getAnomalyDetected())).count();

        Map<Long, Double> stationEnergy = all.stream().collect(
                Collectors.groupingBy(
                        EnergyTelemetryRecord::getStationId,
                        Collectors.summingDouble(r -> r.getEnergyKwh() != null ? r.getEnergyKwh() : 0.0)
                )
        );

        Map<String, Object> report = new HashMap<>();
        report.put("generatedAt", LocalDateTime.now().toString());
        report.put("totalReadings", all.size());
        report.put("totalEnergyKwh", Math.round(totalEnergyKwh * 100.0) / 100.0);
        report.put("averagePowerKw", Math.round(avgPowerKw * 100.0) / 100.0);
        report.put("anomaliesDetected", anomalyCount);
        report.put("stationEnergyBreakdownKwh", stationEnergy);
        return report;
    }

    @GetMapping("/utilization/{stationId}")
    public ResponseEntity<Map<String, Object>> getUtilizationForGridBalancer(@PathVariable Long stationId) {
        List<EnergyTelemetryRecord> records = repository.findByStationIdOrderByRecordedAtDesc(stationId);
        double latestPowerKw = records.isEmpty() || records.get(0).getPowerKw() == null ? 0.0 : records.get(0).getPowerKw();
        double totalEnergyKwh = records.stream().mapToDouble(r -> r.getEnergyKwh() != null ? r.getEnergyKwh() : 0.0).sum();
        boolean hasAnomaly = records.stream().anyMatch(r -> Boolean.TRUE.equals(r.getAnomalyDetected()));

        Map<String, Object> payload = new HashMap<>();
        payload.put("stationId", stationId);
        payload.put("latestPowerKw", latestPowerKw);
        payload.put("totalEnergyKwh", Math.round(totalEnergyKwh * 100.0) / 100.0);
        payload.put("anomalyAlert", hasAnomaly);
        payload.put("forwardedToGridLoadBalancer", true);
        return ResponseEntity.ok(payload);
    }
}
