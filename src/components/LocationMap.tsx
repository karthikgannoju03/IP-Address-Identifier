import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Icon } from 'leaflet';
import { useTheme } from '../context/ThemeContext';

interface LocationMapProps {
  latitude: number;
  longitude: number;
  city?: string;
  country?: string;
}

const LocationMap: React.FC<LocationMapProps> = ({ 
  latitude, 
  longitude, 
  city = 'Unknown', 
  country = 'Unknown' 
}) => {
  const { isDarkMode } = useTheme();
  const [mapKey, setMapKey] = useState(Date.now());
  
  // Create custom marker icon
  const customIcon = new Icon({
    iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  // Re-render map when theme changes
  useEffect(() => {
    setMapKey(Date.now());
  }, [isDarkMode]);

  const tileLayerUrl = isDarkMode 
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

  const attribution = isDarkMode
    ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
    : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

  return (
    <div className="w-full h-[300px] overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
      <MapContainer 
        key={mapKey}
        center={[latitude, longitude]} 
        zoom={13} 
        style={{ height: '100%', width: '100%' }}
        attributionControl={true}
      >
        <TileLayer
          url={tileLayerUrl}
          attribution={attribution}
        />
        <Marker position={[latitude, longitude]} icon={customIcon}>
          <Popup>
            <div className="text-gray-900">
              <p className="font-medium">{city}, {country}</p>
              <p className="text-sm">{latitude.toFixed(6)}, {longitude.toFixed(6)}</p>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default LocationMap;