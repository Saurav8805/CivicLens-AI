'use client'

import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix for default marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

// Custom marker icons based on severity
const getMarkerIcon = (severity: string) => {
  const color =
    severity === 'High' || severity === 'Critical'
      ? '#ef4444'
      : severity === 'Medium'
      ? '#eab308'
      : '#22c55e'

  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  })
}

interface Complaint {
  id: string
  latitude: number
  longitude: number
  category: string
  severity: string
  department: string
  ai_description: string
  status: string
  created_at: string
  image_url: string
}

export default function MapComponent({ complaints }: { complaints: Complaint[] }) {
  // Default center (can be changed to user's location or city center)
  const defaultCenter: [number, number] = [28.6139, 77.209] // Delhi, India

  const center: [number, number] =
    complaints.length > 0
      ? [complaints[0].latitude, complaints[0].longitude]
      : defaultCenter

  return (
    <MapContainer
      center={center}
      zoom={13}
      style={{ width: '100%', height: '100%' }}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {complaints.map((complaint) => (
        <Marker
          key={complaint.id}
          position={[complaint.latitude, complaint.longitude]}
          icon={getMarkerIcon(complaint.severity)}
        >
          <Popup>
            <div className="p-2 min-w-[200px]">
              <img
                src={complaint.image_url}
                alt={complaint.category}
                className="w-full h-32 object-cover rounded mb-2"
              />
              <h3 className="font-bold text-lg mb-1">{complaint.category}</h3>
              <p className="text-sm text-gray-600 mb-2">{complaint.ai_description}</p>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Severity:</span>
                  <span
                    className={`font-semibold ${
                      complaint.severity === 'High' || complaint.severity === 'Critical'
                        ? 'text-red-600'
                        : complaint.severity === 'Medium'
                        ? 'text-yellow-600'
                        : 'text-green-600'
                    }`}
                  >
                    {complaint.severity}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Status:</span>
                  <span className="font-semibold">{complaint.status}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Department:</span>
                  <span className="font-semibold text-xs">{complaint.department}</span>
                </div>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
