"use client";

import { useEffect } from "react";
import { MapContainer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { maptilerLayer, MapStyle } from "@maptiler/leaflet-maptilersdk";
import { Minus, Plus } from "lucide-react";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { useTripContext } from "../context/TripContext";

const BAHAMAS_CENTER: [number, number] = [24.7, -77.5];
const DEFAULT_ZOOM = 6;

function MapTilerLayer() {
  const map = useMap();

  useEffect(() => {
    const layer = maptilerLayer({
      apiKey: process.env.NEXT_PUBLIC_MAPTILER_API_KEY!,
      style: MapStyle["STREETS_V4"],
    }).addTo(map);

    return () => {
      map.removeLayer(layer);
    };
  }, [map]);

  return null;
}

function ZoomControl() {
  const map = useMap();

  return (
    <div className="absolute left-1.75 top-1 z-1000 flex flex-col overflow-hidden rounded-full bg-white shadow-md">
      <button
        onClick={() => map.zoomIn()}
        aria-label="Zoom in"
        className="flex size-10 items-center justify-center text-black hover:bg-gray-100"
      >
        <Plus className="size-4" />
      </button>
      <div className="h-px bg-gray-200" />
      <button
        onClick={() => map.zoomOut()}
        aria-label="Zoom out"
        className="flex size-10 items-center justify-center text-black hover:bg-gray-100"
      >
        <Minus className="size-4" />
      </button>
    </div>
  );
}

export default function MapPanel() {
  useEffect(() => {
    delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: markerIcon2x.src,
      iconUrl: markerIcon.src,
      shadowUrl: markerShadow.src,
    });
  }, []);

  const { itinerary } = useTripContext();
  const stopsWithCoords = itinerary.filter(
    (s): s is typeof s & { lat: number; lng: number } => s.lat != null && s.lng != null
  );

  return (
    <MapContainer
      center={BAHAMAS_CENTER}
      zoom={DEFAULT_ZOOM}
      className="size-full rounded-l-md overflow-hidden"
      scrollWheelZoom
      zoomControl={false}
    >
      <MapTilerLayer />
      <ZoomControl />
      {stopsWithCoords.map((stop) => (
        <Marker key={stop.id} position={[stop.lat, stop.lng]}>
          <Popup>{stop.name}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
