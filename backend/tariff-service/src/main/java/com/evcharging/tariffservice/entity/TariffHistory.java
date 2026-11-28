package com.evcharging.tariffservice.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tariff_history")
public class TariffHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long tariffPolicyId;
    private Long stationId;
    private String stationName;
    private Double previousBaseRate;
    private Double newBaseRate;
    private Double previousPeakRate;
    private Double newPeakRate;
    private String reason;
    private LocalDateTime changedAt = LocalDateTime.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getTariffPolicyId() { return tariffPolicyId; }
    public void setTariffPolicyId(Long tariffPolicyId) { this.tariffPolicyId = tariffPolicyId; }

    public Long getStationId() { return stationId; }
    public void setStationId(Long stationId) { this.stationId = stationId; }

    public String getStationName() { return stationName; }
    public void setStationName(String stationName) { this.stationName = stationName; }

    public Double getPreviousBaseRate() { return previousBaseRate; }
    public void setPreviousBaseRate(Double previousBaseRate) { this.previousBaseRate = previousBaseRate; }

    public Double getNewBaseRate() { return newBaseRate; }
    public void setNewBaseRate(Double newBaseRate) { this.newBaseRate = newBaseRate; }

    public Double getPreviousPeakRate() { return previousPeakRate; }
    public void setPreviousPeakRate(Double previousPeakRate) { this.previousPeakRate = previousPeakRate; }

    public Double getNewPeakRate() { return newPeakRate; }
    public void setNewPeakRate(Double newPeakRate) { this.newPeakRate = newPeakRate; }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }

    public LocalDateTime getChangedAt() { return changedAt; }
    public void setChangedAt(LocalDateTime changedAt) { this.changedAt = changedAt; }
}
