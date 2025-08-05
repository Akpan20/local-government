// src/components/map/google-map-display.tsx
"use client";

import React from 'react';
import { GoogleMap, LoadScript, MarkerF } from '@react-google-maps/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin } from 'lucide-react';

interface GoogleMapDisplayProps {
  apiKey: string | undefined;
  center: {
    lat: number;
    lng: number;
  };
  zoom?: number;
  markerPosition?: {
    lat: number;
    lng: number;
  };
  mapContainerStyle?: React.CSSProperties;
  title?: string;
}

const defaultMapContainerStyle: React.CSSProperties = {
  width: '100%',
  height: '400px',
  borderRadius: '0.5rem', // Match card border radius
};

export function GoogleMapDisplay({
  apiKey,
  center,
  zoom = 15,
  markerPosition,
  mapContainerStyle = defaultMapContainerStyle,
  title = "Our Location"
}: GoogleMapDisplayProps) {
  if (!apiKey) {
    return (
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center">
            <MapPin className="mr-2 h-6 w-6 text-primary" /> {title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div 
            className="flex items-center justify-center bg-muted text-muted-foreground rounded-md"
            style={mapContainerStyle}
          >
            <p>Google Maps API key is missing. Map cannot be displayed.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const currentMarkerPosition = markerPosition || center;

  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle className="flex items-center">
           <MapPin className="mr-2 h-6 w-6 text-primary" /> {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <LoadScript
          googleMapsApiKey={apiKey}
          loadingElement={<div style={mapContainerStyle} className="flex items-center justify-center bg-muted text-muted-foreground rounded-md"><p>Loading map...</p></div>}
        >
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={center}
            zoom={zoom}
            options={{
              streetViewControl: false,
              mapTypeControl: false,
              fullscreenControl: false,
              styles: [ // Optional: Add custom map styles for a more modern look
                {
                  featureType: "poi",
                  elementType: "labels",
                  stylers: [{ visibility: "off" }]
                },
                {
                  featureType: "transit",
                  elementType: "labels.icon",
                  stylers: [{ visibility: "off" }]
                }
              ]
            }}
          >
            <MarkerF position={currentMarkerPosition} />
          </GoogleMap>
        </LoadScript>
      </CardContent>
    </Card>
  );
}
