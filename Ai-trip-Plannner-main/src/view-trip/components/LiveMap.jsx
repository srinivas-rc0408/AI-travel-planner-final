import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default Leaflet icon in React
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function MapBounds({ positions }) {
  const map = useMap();
  useEffect(() => {
    if (positions && positions.length > 0) {
      const bounds = L.latLngBounds(positions);
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [positions, map]);
  return null;
}

function LiveMap({ trip }) {
  const [positions, setPositions] = useState([]);
  const [markers, setMarkers] = useState([]);

  useEffect(() => {
    if (trip?.tripData?.itinerary) {
      const newPositions = [];
      const newMarkers = [];

      trip.tripData.itinerary.forEach((dayItem) => {
        const places = dayItem.plan || dayItem.places || dayItem.itinerary || dayItem.activities || [];
        places.forEach((place) => {
          if (place.geoCoordinates) {
            // Split coordinate string like "40.7128, -74.0060" or use object if exists
            let lat, lng;
            if (typeof place.geoCoordinates === 'string') {
               const coords = place.geoCoordinates.split(',');
               if (coords.length >= 2) {
                 lat = parseFloat(coords[0].trim());
                 lng = parseFloat(coords[1].trim());
                 if (coords[0].toUpperCase().includes('S')) lat = -Math.abs(lat);
                 if (coords[1].toUpperCase().includes('W')) lng = -Math.abs(lng);
               }
            } else if (place.geoCoordinates && place.geoCoordinates.lat && place.geoCoordinates.lng) {
               lat = place.geoCoordinates.lat;
               lng = place.geoCoordinates.lng;
            }

            if (!isNaN(lat) && !isNaN(lng)) {
               newPositions.push([lat, lng]);
               newMarkers.push({
                  lat,
                  lng,
                  name: place.placeName,
                  details: place.placeDetails
               });
            }
          }
        });
      });

      setPositions(newPositions);
      setMarkers(newMarkers);
    }
  }, [trip]);

  if (!positions || positions.length === 0) return (
    <div className='w-full h-[400px] bg-slate-200 mt-10 rounded-xl flex items-center justify-center text-slate-500'>
      Loading Map data...
    </div>
  );

  return (
    <div className='mt-10 mb-10'>
        <h2 className='font-bold text-xl mb-5'>Live Itinerary Map</h2>
        <div className='h-[500px] w-full rounded-2xl overflow-hidden border'>
            <MapContainer center={positions[0]} zoom={13} scrollWheelZoom={false} style={{ height: "100%", width: "100%" }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {markers.map((marker, i) => (
                    <Marker position={[marker.lat, marker.lng]} key={i}>
                        <Popup>
                            <strong>{marker.name}</strong><br />
                            <span className="text-xs text-gray-500">{marker.details}</span>
                        </Popup>
                    </Marker>
                ))}
                <Polyline positions={positions} color="blue" />
                <MapBounds positions={positions} />
            </MapContainer>
        </div>
    </div>
  );
}

export default LiveMap;
