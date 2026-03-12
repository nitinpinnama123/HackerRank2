import React from 'react';
import WeatherDisplayComponent from './WeatherDisplayComponent';

interface GalleryProps {
  cities: any[]; // Replace with WeatherRecord interface
}

const RegionGalleryComponent: React.FC<GalleryProps> = ({ cities }) => {
  return (
    <div className="gallery-grid">
      {cities.map((city) => (
        <WeatherDisplayComponent key={city.id} city={city} isFullDetail={false} />
      ))}
    </div>
  );
};

export default RegionGalleryComponent;