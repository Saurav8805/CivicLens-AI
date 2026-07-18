'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Camera, LogOut, MapPin, Clock, CheckCircle, AlertCircle } from 'lucide-react'

export default function CitizenDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [complaints, setComplaints] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      router.push('/login')
      return
    }
    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)

    fetchUserComplaints(parsedUser.id)
  }, [router])

  const fetchUserComplaints = async (userId: string) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/users/${userId}/complaints`
      )
      const data = await response.json()

      if (data.success) {
        setComplaints(data.complaints)
      }
    } catch (error) {
      console.error('Error fetching complaints:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('session')
    router.push('/')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'text-yellow-600 bg-yellow-100'
      case 'In Progress':
        return 'text-blue-600 bg-blue-100'
      case 'Resolved':
        return 'text-green-600 bg-green-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical':
      case 'High':
        return 'text-red-600'
      case 'Medium':
        return 'text-yellow-600'
      case 'Low':
        return 'text-green-600'
      default:
        return 'text-gray-600'
    }
  }

  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Camera className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">CivicLens AI</span>
            </Link>
            <div className="flex gap-4 items-center">
              <Link
                href="/map"
                className="px-4 py-2 text-gray-700 hover:text-blue-600 transition"
              >
                View Map
              </Link>
              <Link
                href="/upload"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Report Issue
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-red-600 transition"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome, {user.name}!</h1>
          <p className="text-gray-600">Track your reported civic issues</p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Reports</p>
                <p className="text-3xl font-bold text-gray-900">{complaints.length}</p>
              </div>
              <Camera className="h-12 w-12 text-blue-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Pending</p>
                <p className="text-3xl font-bold text-yellow-600">
                  {complaints.filter((c) => c.status === 'Pending').length}
                </p>
              </div>
              <Clock className="h-12 w-12 text-yellow-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">In Progress</p>
                <p className="text-3xl font-bold text-blue-600">
                  {complaints.filter((c) => c.status === 'In Progress').length}
                </p>
              </div>
              <AlertCircle className="h-12 w-12 text-blue-500 opacity-20" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Resolved</p>
                <p className="text-3xl font-bold text-green-600">
                  {complaints.filter((c) => c.status === 'Resolved').length}
                </p>
              </div>
              <CheckCircle className="h-12 w-12 text-green-500 opacity-20" />
            </div>
          </div>
        </div>

        {/* Complaints List */}
        <div className="bg-white rounded-xl shadow">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-gray-900">Your Complaints</h2>
          </div>

          {loading ? (
            <div className="p-8 text-center text-gray-600">Loading complaints...</div>
          ) : complaints.length === 0 ? (
            <div className="p-8 text-center">
              <Camera className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">No complaints yet</p>
              <Link
                href="/upload"
                className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Report Your First Issue
              </Link>
            </div>
          ) : (
            <div className="divide-y">
              {complaints.map((complaint) => (
                <div key={complaint.id} className="p-6 hover:bg-gray-50 transition">
                  <div className="flex gap-4">
                    <img
                      src={complaint.image_url}
                      alt={complaint.category}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">
                            {complaint.category}
                          </h3>
                          <p className="text-sm text-gray-600">{complaint.department}</p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                            complaint.status
                          )}`}
                        >
                          {complaint.status}
                        </span>
                      </div>
                      <p className="text-gray-700 mb-3">{complaint.ai_description}</p>
                      <div className="flex gap-6 text-sm mb-2">
                        <div>
                          <span className="text-gray-600">Severity: </span>
                          <span className={`font-semibold ${getSeverityColor(complaint.severity)}`}>
                            {complaint.severity}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-600">
                            <MapPin className="inline h-4 w-4 mr-1" />
                          </span>
                          <span className="text-gray-700">
                            {complaint.latitude.toFixed(4)}, {complaint.longitude.toFixed(4)}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-600">Reported: </span>
                          <span className="text-gray-700">
                            {new Date(complaint.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      {complaint.updated_at !== complaint.created_at && (
                        <div className="mt-2 flex items-center gap-2 text-sm">
                          <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold">
                            ✓ Status Updated
                          </span>
                          <span className="text-gray-600">
                            Last updated: {new Date(complaint.updated_at).toLocaleDateString()} at{' '}
                            {new Date(complaint.updated_at).toLocaleTimeString()}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
