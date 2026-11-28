package com.evcharging.tariffservice.repository;

import com.evcharging.tariffservice.entity.TariffPolicy;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface TariffPolicyRepository extends JpaRepository<TariffPolicy, Long> {
    Optional<TariffPolicy> findFirstByStationIdAndActiveTrue(Long stationId);
}
