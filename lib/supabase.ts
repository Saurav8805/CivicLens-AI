import { createBrowserClient } from '@supabase/ssr'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Create a Supabase client for client-side operations
export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey)

export type User = {
  id: string
  name: string
  email: string
  role: 'citizen' | 'admin'
  created_at: string
}

export type Complaint = {
  id: string
  user_id: string
  image_url: string
  latitude: number
  longitude: number
  category: string
  severity: 'Low' | 'Medium' | 'High' | 'Critical'
  department: string
  ai_description: string
  confidence?: number
  size?: string
  status: 'Pending' | 'In Progress' | 'Resolved'
  created_at: string
  updated_at: string
}

export type Department = {
  id: string
  department_name: string
  description?: string
  created_at: string
}
