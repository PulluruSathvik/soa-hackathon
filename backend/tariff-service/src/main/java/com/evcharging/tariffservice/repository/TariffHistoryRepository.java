package com.evcharging.tariffservice.repository;

import com.evcharging.tariffservice.entity.TariffHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TariffHistoryRepository extends JpaRepository<TariffHistory, Long> {
    List<TariffHistory> findAllByOrderByChangedAtDesc();
}
