'use client'

import { useEffect, useRef } from 'react'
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
  const mapRef = useRef<L.Map | null>(null)
  const mapContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Only create map if it doesn't exist yet
    if (!mapRef.current && mapContainerRef.current) {
      // Default center
      const defaultCenter: [number, number] = [28.6139, 77.209]
      const center: [number, number] =
        complaints.length > 0
          ? [complaints[0].latitude, complaints[0].longitude]
          : defaultCenter

      // Create map
      const map = L.map(mapContainerRef.current).setView(center, 13)

      // Add tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map)

      mapRef.current = map
    }

    // Update markers when complaints change
    if (mapRef.current) {
      // Clear existing markers
      mapRef.current.eachLayer((layer) => {
        if (layer instanceof L.Marker) {
          mapRef.current?.removeLayer(layer)
        }
      })

      // Add new markers
      complaints.forEach((complaint) => {
        const marker = L.marker([complaint.latitude, complaint.longitude], {
          icon: getMarkerIcon(complaint.severity),
        })

        const popupContent = `
          <div style="padding: 8px; min-width: 200px;">
            <img src="${complaint.image_url}" alt="${complaint.category}" style="width: 100%; height: 128px; object-fit: cover; border-radius: 4px; margin-bottom: 8px;" />
            <h3 style="font-weight: bold; font-size: 18px; margin-bottom: 4px;">${complaint.category}</h3>
            <p style="font-size: 14px; color: #666; margin-bottom: 8px;">${complaint.ai_description}</p>
            <div style="font-size: 14px;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                <span style="color: #666;">Severity:</span>
                <span style="font-weight: 600; color: ${
                  complaint.severity === 'High' || complaint.severity === 'Critical'
                    ? '#dc2626'
                    : complaint.severity === 'Medium'
                    ? '#ca8a04'
                    : '#16a34a'
                };">${complaint.severity}</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                <span style="color: #666;">Status:</span>
                <span style="font-weight: 600;">${complaint.status}</span>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span style="color: #666;">Department:</span>
                <span style="font-weight: 600; font-size: 12px;">${complaint.department}</span>
              </div>
            </div>
          </div>
        `

        marker.bindPopup(popupContent).addTo(mapRef.current!)
      })
    }

    // Cleanup on unmount
    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, [complaints])

  return <div ref={mapContainerRef} style={{ width: '100%', height: '100%' }} />
}
