import { useEffect, useRef } from 'react';
import L from 'leaflet';

/**
 * Reusable Leaflet + OpenStreetMap component compatible with React 19.
 * Supports markers, polylines (routes), and heat-style circle overlays.
 */
export default function LeafletMap({
  center = [28.6255, 77.2165],
  zoom = 14,
  markers = [],
  polylines = [],
  heatCircles = [],
  heightClass = 'h-80 sm:h-96',
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const layerGroupRef = useRef(null);
  const initialViewRef = useRef({ center, zoom });

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return undefined;

    const map = L.map(containerRef.current, {
      center: initialViewRef.current.center,
      zoom: initialViewRef.current.zoom,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerGroupRef.current = group;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    polylines.forEach((line) => {
      const poly = L.polyline(line.coordinates, {
        color: line.color || '#06b6d4',
        weight: line.selected ? 6 : 3.5,
        opacity: line.selected ? 0.95 : 0.45,
        dashArray: line.dashed ? '6 6' : undefined,
      });
      if (line.label) {
        poly.bindPopup(`<strong>${line.label}</strong>`);
      }
      poly.addTo(group);
    });

    heatCircles.forEach((circle) => {
      const color =
        circle.intensity >= 0.8 ? '#e11d48' : circle.intensity >= 0.6 ? '#7c3aed' : '#06b6d4';
      const heat = L.circle([circle.lat, circle.lng], {
        radius: 170 + (circle.intensity || 0.5) * 180,
        color,
        weight: 1.5,
        fillColor: color,
        fillOpacity: 0.28,
      });
      if (circle.popup) {
        heat.bindPopup(circle.popup);
      }
      heat.addTo(group);
    });

    markers.forEach((m) => {
      const markerColor = m.color || '#5b21b6';
      const dot = L.circleMarker([m.lat, m.lng], {
        radius: m.radius || 8,
        color: '#ffffff',
        weight: 2.5,
        fillColor: markerColor,
        fillOpacity: 0.95,
      });
      if (m.popup) {
        dot.bindPopup(m.popup);
      }
      dot.addTo(group);
    });

    map.setView(center, zoom, { animate: true });
  }, [center, zoom, markers, polylines, heatCircles]);

  return (
    <div
      ref={containerRef}
      className={`w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 ${heightClass}`}
    />
  );
}
