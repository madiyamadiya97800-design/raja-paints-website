"use client";

import React, { useEffect, useRef } from "react";
import L from "leaflet";
import { COMPANY } from "@/lib/businessData";

export default function KhandwaMap() {
  const ref = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    if (!ref.current || mapRef.current) return;
    const { lat, lng } = COMPANY.khandwaCoords;
    const map = L.map(ref.current, { center: [lat, lng], zoom: 14, scrollWheelZoom: false });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    const icon = L.divIcon({
      className: "raja-pin",
      html: `<div style="width:24px;height:24px;border-radius:50%;background:#f6911d;border:4px solid #173460;box-shadow:0 3px 10px rgba(0,0,0,0.45);"></div>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12],
    });

    L.marker([lat, lng], { icon })
      .addTo(map)
      .bindPopup(
        `<div style="font-family:Segoe UI,sans-serif;min-width:190px;">
          <strong style="color:#173460;">H A RAJA — Raja Paints</strong><br/>
          <span style="font-size:11px;color:#475569;">${COMPANY.addressEn}</span><br/>
          <b style="color:#e07d00;font-size:11px;">${COMPANY.phoneDisplay}</b>
        </div>`
      )
      .openPopup();

    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return <div ref={ref} className="h-[360px] w-full rounded-2xl border border-[var(--border-subtle)]" />;
}
