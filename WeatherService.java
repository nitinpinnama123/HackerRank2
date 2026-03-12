package org.example.hackerrank2.services;

import lombok.RequiredArgsConstructor;
import org.example.hackerrank2.objects.WeatherRecord;
import org.example.weatherapi.objects.WeatherDTO;
import org.example.weatherapi.repositories.WeatherRepo;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class WeatherService {

    private final WeatherRepository weatherRepository;

    public WeatherRecord createWeather(WeatherDTO dto) {
        WeatherRecord record = new WeatherRecord();
        // Mapping DTO to Entity
        record.setCityName(dto.getCityName());
        record.setRegion(dto.getRegion());
        record.setLatitude(dto.getLatitude());
        record.setLongitude(dto.getLongitude());
        record.setTemperature(dto.getTemperature());
        record.setTimestamp(dto.getTimestamp());

        return weatherRepository.save(record);
    }

    public List<WeatherRecord> searchWeather(String cityName, String region) {
        if (cityName != null && region != null) {
            return weatherRepository.findByCityNameIgnoreCaseAndRegionIgnoreCase(cityName, region);
        } else if (cityName != null) {
            return weatherRepository.findByCityNameIgnoreCase(cityName);
        } else if (region != null) {
            return weatherRepository.findByRegionIgnoreCase(region);
        }
        return weatherRepository.findAll();
    }

    public Optional<WeatherRecord> getById(Long id) {
        return weatherRepository.findById(id);
    }
}