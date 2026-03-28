import { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import PriorityBadge from '../common/PriorityBadge';

function createMarkerIcon(priority, status, isSelected) {
  const isResolved = status === "resolved";
  let color, size, className;

  if (isResolved || priority === "LOW") {
    color = "#94a3b8";
    size = isSelected ? 24 : 12;
    className = "incident-marker";
  } else if (priority === "MEDIUM") {
    color = "#d97706";
    size = isSelected ? 24 : 14;
    className = "incident-marker";
  } else {
    color = "#dc2626";
    size = isSelected ? 24 : 18;
    className = "incident-marker marker-high";
  }

  const borderStyle = isSelected ? "border: 3px solid #1e293b;" : "";

  return L.divIcon({
    className: '',
    html: `<div class="${className}" style="
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border-radius: 50%;
      ${borderStyle}
      box-shadow: 0 1px 4px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

function FlyToController({ selectedId, incidents }) {
  const map = useMap();

  useEffect(() => {
    if (!selectedId) return;
    const inc = incidents.find(i => i.id === selectedId);
    if (inc) {
      map.flyTo([inc.lat, inc.lng], 15, { duration: 1.2 });
    }
  }, [selectedId, incidents, map]);

  return null;
}

const typeColors = {
  Fire: "#dc2626",
  Flood: "#2563eb",
  Medical: "#16a34a",
  Collapse: "#d97706",
  Landslide: "#78716c",
  Wind: "#64748b",
};

export default function MapView({ incidents, selectedId, onSelect }) {
  const markers = useMemo(() => {
    return incidents.map((inc) => ({
      ...inc,
      icon: createMarkerIcon(inc.priority, inc.status, inc.id === selectedId),
    }));
  }, [incidents, selectedId]);

  // Get unique types from incidents
  const types = useMemo(() => {
    const seen = new Set();
    return incidents.reduce((acc, inc) => {
      if (!seen.has(inc.type)) {
        seen.add(inc.type);
        acc.push(inc.type);
      }
      return acc;
    }, []);
  }, [incidents]);

  return (
    <div className="relative flex-1 h-full">
      <MapContainer
        center={[28.6139, 77.2090]}
        zoom={11}
        className="w-full h-full"
        zoomControl={true}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        <FlyToController selectedId={selectedId} incidents={incidents} />

        {markers.map((inc) => (
          <Marker
            key={inc.id}
            position={[inc.lat, inc.lng]}
            icon={inc.icon}
            eventHandlers={{
              click: () => onSelect(inc.id),
            }}
          >
            <Popup>
              <div className="p-3 min-w-[200px]">
                <div className="flex items-center gap-2 mb-2">
                  <PriorityBadge priority={inc.priority} size="sm" />
                  <span className="font-mono text-[10px] text-slate-400">{inc.id}</span>
                </div>
                <p className="font-semibold text-slate-800 text-sm mb-1">{inc.title}</p>
                <p className="text-xs text-slate-500 mb-2">{inc.location}</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(inc.id);
                  }}
                  className="w-full text-xs font-semibold bg-gov-blue text-white px-3 py-1.5 rounded-sm hover:bg-blue-800 transition-colors"
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Legend overlay */}
      <div className="absolute top-3 left-3 z-[1000] bg-white border border-slate-200 rounded p-3 shadow-sm">
        <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-2">Incident Types</p>
        <div className="flex flex-col gap-1.5">
          {types.map((type) => (
            <div key={type} className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ background: typeColors[type] || "#64748b" }}
              ></span>
              <span className="text-xs text-slate-600">{type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
