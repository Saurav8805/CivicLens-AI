import Link from 'next/link'
import { Camera, MapPin, Bot, Users, TrendingUp, Shield } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Camera className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">CivicLens AI</span>
            </div>
            <div className="flex gap-4">
              <Link
                href="/login"
                className="px-4 py-2 text-gray-700 hover:text-blue-600 transition"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            See a Problem. <span className="text-blue-600">Snap It.</span>
            <br />
            AI Handles the Rest.
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Report civic issues in seconds. Our AI analyzes, categorizes, and routes your complaint
            to the right department automatically.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/upload"
              className="px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-semibold hover:bg-blue-700 transition shadow-lg"
            >
              Report an Issue
            </Link>
            <Link
              href="/map"
              className="px-8 py-4 bg-white text-blue-600 border-2 border-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition"
            >
              View Map
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Camera className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">1. Snap a Photo</h3>
            <p className="text-gray-600">
              Take a picture of any civic issue - pothole, garbage, broken streetlight, etc.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Bot className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">2. AI Analyzes</h3>
            <p className="text-gray-600">
              Our AI automatically detects the issue, writes a complaint, and determines severity.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">3. Auto-Routed</h3>
            <p className="text-gray-600">
              Complaint is sent to the right department dashboard for immediate action.
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">30s</div>
              <div className="text-blue-100">Average Report Time</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">96%</div>
              <div className="text-blue-100">AI Accuracy</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">8+</div>
              <div className="text-blue-100">Issue Categories</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Always Available</div>
            </div>
          </div>
        </div>
      </div>

      {/* Issues Detected */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Issues We Detect</h2>
        <div className="grid md:grid-cols-4 gap-4">
          {[
            'Potholes',
            'Garbage Accumulation',
            'Broken Streetlights',
            'Water Leakage',
            'Fallen Trees',
            'Damaged Roads',
            'Broken Traffic Signals',
            'Open Manholes',
          ].map((issue) => (
            <div
              key={issue}
              className="bg-white p-4 rounded-lg shadow text-center font-semibold text-gray-700 hover:shadow-md transition"
            >
              {issue}
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Make Your City Better?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of citizens using AI to improve their communities
          </p>
          <Link
            href="/register"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-gray-100 transition shadow-lg"
          >
            Start Reporting Now
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Camera className="h-6 w-6 text-blue-400" />
            <span className="text-xl font-bold text-white">CivicLens AI</span>
          </div>
          <p className="mb-2">Built for NamasteDev AI Hackathon 2024</p>
          <p className="text-sm">One Photo. One Click. AI Takes Care of the Rest.</p>
        </div>
      </footer>
    </div>
  )
}
