"use client"

import { Circle, MapContainer, Marker, Polygon, TileLayer, Tooltip, useMap } from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import { useEffect } from "react"
import type { Alert } from "@/data/alerts"

const colors = { Severe: "#b42318", Moderate: "#c56a08", Advisory: "#bf8a00" }
const pin = (severity: Alert["severity"]) => L.divIcon({ className: "satark-pin", html: `<span style="--pin:${colors[severity]}"></span>`, iconSize: [22, 22], iconAnchor: [11, 11] })
function Recenter({ selected, userPosition }: { selected: Alert | null; userPosition: [number, number] | null }) { const map = useMap(); useEffect(() => { if (selected) map.flyTo([selected.lat, selected.lng], 13, { duration: 0.7 }); else if (userPosition) map.flyTo(userPosition, 12, { duration: 0.7 }) }, [selected, userPosition, map]); return null }

export default function RiskMap({ alerts, selected, showLightning, showFlood, userPosition, language, onSelect }: { alerts: Alert[]; selected: Alert | null; showLightning: boolean; showFlood: boolean; userPosition: [number, number] | null; language: "en" | "hi"; onSelect: (alert: Alert) => void }) {
  const hindi = language === "hi"
  return <MapContainer center={[23.2599,77.4126]} zoom={11} scrollWheelZoom={false} className="risk-map" aria-label={hindi ? "भोपाल का इंटरैक्टिव डेमो जोखिम मानचित्र" : "Interactive demo risk map centered on Bhopal"}>
    <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
    <Recenter selected={selected} userPosition={userPosition} />
    <Circle center={[23.2599,77.4126]} radius={440} pathOptions={{ color: "#1456a0", fillColor: "#7ab6e8", fillOpacity: 0.18, weight: 2 }}><Tooltip>{hindi ? "डेमो स्थान · भोपाल शहर का केंद्र" : "Demo city-centre location · Bhopal"}</Tooltip></Circle>
    {userPosition && <Circle center={userPosition} radius={100} pathOptions={{ color: "#1456a0", fillColor: "#4387bd", fillOpacity: 0.72, weight: 2 }}><Tooltip>{hindi ? "आपका डिवाइस स्थान" : "Your location (device location)"}</Tooltip></Circle>}
    {showFlood && <Polygon positions={[[23.296,77.325],[23.305,77.351],[23.278,77.374],[23.268,77.344]]} pathOptions={{ color: "#337bb4", fillColor: "#69aada", fillOpacity: 0.25, weight: 2 }}><Tooltip>{hindi ? "डेमो बाढ़ जोखिम क्षेत्र" : "Demo flood risk zone"}</Tooltip></Polygon>}
    {alerts.filter(a => a.type === "Lightning" ? showLightning : showFlood).map(alert => <Marker key={alert.id} position={[alert.lat,alert.lng]} icon={pin(alert.severity)} eventHandlers={{ click: () => onSelect(alert) }}><Tooltip>{hindi ? (alert.type === "Lightning" ? "बिजली गिरना" : "बाढ़") : alert.type} · {hindi ? alert.locationHi : alert.location} · {hindi ? (alert.severity === "Severe" ? "गंभीर" : alert.severity === "Moderate" ? "मध्यम" : "सलाह") : alert.severity}</Tooltip></Marker>)}
  </MapContainer>
}
