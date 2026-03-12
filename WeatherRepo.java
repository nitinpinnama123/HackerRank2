package org.example.hackerrank2.repositories;

import org.example.hackerrank2.objects.WeatherRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WeatherRepository extends JpaRepository<WeatherRecord, Long> {
    List<WeatherRecord> findByCityNameIgnoreCase(String cityName);
    List<WeatherRecord> findByRegionIgnoreCase(String region);
    List<WeatherRecord> findByCityNameIgnoreCaseAndRegionIgnoreCase(String cityName, String region);
}