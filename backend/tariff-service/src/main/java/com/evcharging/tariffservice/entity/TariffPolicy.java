package com.evcharging.tariffservice.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tariff_policies")
public class TariffPolicy {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long stationId;

    private String stationName;
    private String policyName;
    private Double baseRatePerKwh;
    private Double peakRatePerKwh;
    private Double offPeakRatePerKwh;
    private Integer peakStartHour;
    private Integer peakEndHour;
    private Double demandMultiplier;
    private Boolean active = true;
    private LocalDateTime updatedAt = LocalDateTime.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getStationId() { return stationId; }
    public void setStationId(Long stationId) { this.stationId = stationId; }

    public String getStationName() { return stationName; }
    public void setStationName(String stationName) { this.stationName = stationName; }

    public String getPolicyName() { return policyName; }
    public void setPolicyName(String policyName) { this.policyName = policyName; }

    public Double getBaseRatePerKwh() { return baseRatePerKwh; }
    public void setBaseRatePerKwh(Double baseRatePerKwh) { this.baseRatePerKwh = baseRatePerKwh; }

    public Double getPeakRatePerKwh() { return peakRatePerKwh; }
    public void setPeakRatePerKwh(Double peakRatePerKwh) { this.peakRatePerKwh = peakRatePerKwh; }

    public Double getOffPeakRatePerKwh() { return offPeakRatePerKwh; }
    public void setOffPeakRatePerKwh(Double offPeakRatePerKwh) { this.offPeakRatePerKwh = offPeakRatePerKwh; }

    public Integer getPeakStartHour() { return peakStartHour; }
    public void setPeakStartHour(Integer peakStartHour) { this.peakStartHour = peakStartHour; }

    public Integer getPeakEndHour() { return peakEndHour; }
    public void setPeakEndHour(Integer peakEndHour) { this.peakEndHour = peakEndHour; }

    public Double getDemandMultiplier() { return demandMultiplier; }
    public void setDemandMultiplier(Double demandMultiplier) { this.demandMultiplier = demandMultiplier; }

    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
