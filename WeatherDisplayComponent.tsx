import React from 'react';

interface WeatherRecord {
  id: number;
  cityName: string;
  region: string;
  latitude: number;
  longitude: number;
  temperature: number;
  timestamp: number;
}

interface WeatherDisplayProps {
  city: WeatherRecord;
  isFullDetail: boolean;
}

const WeatherDisplayComponent: React.FC<WeatherDisplayProps> = ({ city, isFullDetail }) => {
  // Requirement: Logic for themes and icons based on temperature
  const isCold = city.temperature < 15;
  const themeClass = isCold ? 'cold-theme' : 'warm-theme';
  const WeatherIcon = isCold ? '❄️' : '☀️';

  return (
    <div className={`weather-card ${themeClass} ${isFullDetail ? 'full-detail' : 'minimal-detail'}`}>
      <h3>
        {city.cityName} {WeatherIcon}
      </h3>

      <p className="temp-display">
        {city.temperature}°C
      </p>

      {/* Requirement: Full detail vs Minimal detail toggle */}
      {isFullDetail && (
        <div className="metadata">
          <p><strong>Region:</strong> {city.region}</p>
          <p><strong>Latitude:</strong> {city.latitude}</p>
          <p><strong>Longitude:</strong> {city.longitude}</p>
          <p><strong>Recorded at:</strong> {new Date(city.timestamp).toLocaleString()}</p>
        </div>
      )}
    </div>
  );
};

export default WeatherDisplayComponent;