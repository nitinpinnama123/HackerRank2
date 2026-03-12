package org.example.hackerrank2.objects;

import lombok.*;

@Data
@Entity
public class WeatherRecord {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String cityName;
    private String region;
    private Double latitude;
    private Double longitude;
    private Double temperature;
    private Long timestamp;
}