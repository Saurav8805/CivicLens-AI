'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Camera, LogOut, TrendingUp, Clock, CheckCircle, AlertTriangle } from 'lucide-react'

export default function AdminDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [complaints, setComplaints] = useState<any[]>([])
  const [stats, setStats] = useState<any>(null)
  const [selectedDepartment, setSelectedDepartment] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      router.push('/login')
      return
    }
    const parsedUser = JSON.parse(userData)

    if (parsedUser.role !== 'admin') {
      router.push('/dashboard')
      return
    }

    setUser(parsedUser)
    fetchData()
  }, [router, selectedDepartment])

  const fetchData = async () => {
    try {
      const params = new URLSearchParams()
      if (selectedDepartment) params.append('department', selectedDepartment)

      const [complaintsRes, statsRes] = await Promise.all([
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/complaints?${params}`),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard/stats?${params}`),
      ])

      const complaintsData = await complaintsRes.json()
      const statsData = await statsRes.json()

      if (complaintsData.success) setComplaints(complaintsData.complaints)
      if (statsData.success) setStats(statsData.stats)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusUpdate = async (complaintId: string, newStatus: string) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/complaints/${complaintId}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ status: newStatus }),
        }
      )

      const data = await response.json()

      if (data.success) {
        // Update local state
        setComplaints(
          complaints.map((c) => (c.id === complaintId ? { ...c, status: newStatus } : c))
        )
        fetchData() // Refresh stats
      }
    } catch (error) {
      console.error('Error updating status:', error)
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
            <div className="flex items-center space-x-2">
              <Camera className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">CivicLens AI</span>
              <span className="px-3 py-1 bg-purple-100 text-purple-600 text-sm font-semibold rounded-full ml-4">
                Admin
              </span>
            </div>
            <div className="flex gap-4 items-center">
              <Link
                href="/map"
                className="px-4 py-2 text-gray-700 hover:text-blue-600 transition"
              >
                View Map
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Department Dashboard</h1>
          <p className="text-gray-600">Manage and resolve civic complaints</p>
        </div>

        {/* Department Filter */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filter by Department
          </label>
          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">All Departments</option>
            <option value="Road Department">Road Department</option>
            <option value="Sanitation">Sanitation</option>
            <option value="Water Supply">Water Supply</option>
            <option value="Electricity">Electricity</option>
            <option value="Parks Department">Parks Department</option>
            <option value="Traffic Management">Traffic Management</option>
          </select>
        </div>

        {/* Stats */}
        {stats && (
          <div className="grid md:grid-cols-5 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                </div>
                <TrendingUp className="h-12 w-12 text-blue-500 opacity-20" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Pending</p>
                  <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
                </div>
                <Clock className="h-12 w-12 text-yellow-500 opacity-20" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">In Progress</p>
                  <p className="text-3xl font-bold text-blue-600">{stats.inProgress}</p>
                </div>
                <AlertTriangle className="h-12 w-12 text-blue-500 opacity-20" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Resolved</p>
                  <p className="text-3xl font-bold text-green-600">{stats.resolved}</p>
                </div>
                <CheckCircle className="h-12 w-12 text-green-500 opacity-20" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">High Priority</p>
                  <p className="text-3xl font-bold text-red-600">{stats.high}</p>
                </div>
                <AlertTriangle className="h-12 w-12 text-red-500 opacity-20" />
              </div>
            </div>
          </div>
        )}

        {/* Complaints List */}
        <div className="bg-white rounded-xl shadow">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-gray-900">Complaints</h2>
          </div>

          {loading ? (
            <div className="p-8 text-center text-gray-600">Loading complaints...</div>
          ) : complaints.length === 0 ? (
            <div className="p-8 text-center text-gray-600">No complaints found</div>
          ) : (
            <div className="divide-y">
              {complaints.map((complaint) => (
                <div key={complaint.id} className="p-6">
                  <div className="flex gap-4">
                    <img
                      src={complaint.image_url}
                      alt={complaint.category}
                      className="w-32 h-32 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">
                            {complaint.category}
                          </h3>
                          <p className="text-sm text-gray-600">{complaint.department}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`font-semibold ${getSeverityColor(complaint.severity)}`}>
                            {complaint.severity}
                          </span>
                        </div>
                      </div>
                      <p className="text-gray-700 mb-3">{complaint.ai_description}</p>
                      <div className="mb-3">
                        <p className="text-sm text-gray-600">
                          Reported by: {complaint.users?.name || 'Anonymous'} on{' '}
                          {new Date(complaint.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-600">Status:</span>
                        <select
                          value={complaint.status}
                          onChange={(e) => handleStatusUpdate(complaint.id, e.target.value)}
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                            complaint.status
                          )} cursor-pointer`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                      </div>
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
