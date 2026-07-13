import { Agence } from '@/types';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useRef } from 'react';

const PIN_SVG =
    '<svg width="30" height="30" viewBox="0 0 24 24" fill="none">' +
    '<path d="M17.5834 5.166C14.5 2.083 9.5 2.083 6.417 5.166 3.333 8.25 3.333 13.333 6.417 16.416L12 22l5.583-5.667C20.667 13.333 20.667 8.25 17.583 5.166zM12 12.417c-.917 0-1.667-.75-1.667-1.667S11.083 9.083 12 9.083s1.667.75 1.667 1.667S12.917 12.417 12 12.417z" fill="#E8A52B"/>' +
    '</svg>';

interface Props {
    agences: Agence[];
    heightClassName?: string;
    className?: string;
}

export default function AgencesMap({ agences, heightClassName = 'h-[320px]', className = '' }: Props) {
    const containerRef = useRef<HTMLDivElement>(null);
    const mapRef = useRef<L.Map | null>(null);

    useEffect(() => {
        if (!containerRef.current || agences.length === 0) return;

        // Fully locked display map — clickable pins only, no pan/zoom/touch interaction.
        const map = L.map(containerRef.current, {
            zoomControl: false,
            dragging: false,
            scrollWheelZoom: false,
            doubleClickZoom: false,
            touchZoom: false,
            boxZoom: false,
            keyboard: false,
        });
        mapRef.current = map;

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap contributors',
        }).addTo(map);

        agences.forEach((agence) => {
            const icon = L.divIcon({
                className: 'agence-marker',
                html: `<div class="city-pin"><div class="city-label">${agence.name}</div>${PIN_SVG}</div>`,
                iconSize: [120, 60],
                iconAnchor: [60, 58],
            });

            const marker = L.marker([agence.lat, agence.lng], { icon, title: agence.name }).addTo(map);
            marker.on('click', () => {
                window.open(`https://maps.google.com/?q=${agence.lat},${agence.lng}`, '_blank', 'noopener');
            });
        });

        const bounds = agences.map((a) => [a.lat, a.lng] as [number, number]);
        if (bounds.length === 1) {
            map.setView(bounds[0], 14);
        } else {
            map.fitBounds(bounds, { padding: [60, 60], maxZoom: 13 });
        }

        setTimeout(() => map.invalidateSize(), 200);

        return () => {
            map.remove();
            mapRef.current = null;
        };
    }, [agences]);

    return <div ref={containerRef} className={`w-full ${heightClassName} ${className}`} />;
}
