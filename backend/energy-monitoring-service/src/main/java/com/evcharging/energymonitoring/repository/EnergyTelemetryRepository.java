package com.evcharging.energymonitoring.repository;

import com.evcharging.energymonitoring.entity.EnergyTelemetryRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EnergyTelemetryRepository extends JpaRepository<EnergyTelemetryRecord, Long> {
    List<EnergyTelemetryRecord> findAllByOrderByRecordedAtDesc();
    List<EnergyTelemetryRecord> findByAnomalyDetectedTrueOrderByRecordedAtDesc();
    List<EnergyTelemetryRecord> findByStationIdOrderByRecordedAtDesc(Long stationId);
}
