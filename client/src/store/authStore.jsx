import { create } from 'zustand'
import axios from 'axios'
import { API_BASE_URL } from '../lib/api'

const useAuthStore = create((set) => ({
  isAuthenticated: !!localStorage.getItem('token'),
  userRole: localStorage.getItem('userRole'),
  profile: null,
  isLoading: false,
  error: null,

  login: async (token, role) => {
    localStorage.setItem('token', token)
    localStorage.setItem('userRole', role)
    set({ isAuthenticated: true, userRole: role, isLoading: true, error: null })

    // Fetch profile immediately after login
    try {
      const response = await axios.get(`${API_BASE_URL}/api/auth/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      set({ profile: response.data, isLoading: false })
    } catch (error) {
      console.error('Profile fetch error after login:', error)
      set({ isLoading: false, error: error.response?.data?.message || 'Failed to fetch profile' })
    }
  },

  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userRole')
    set({ isAuthenticated: false, userRole: null, profile: null, isLoading: false, error: null })
  },

  fetchProfile: async () => {
    const token = localStorage.getItem('token')

    if (!token) {
      set({ profile: null, isLoading: false, error: null })
      return
    }

    try {
      set({ isLoading: true, error: null })
      const response = await axios.get(`${API_BASE_URL}/api/auth/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      set({ profile: response.data, isLoading: false })
    } catch (error) {
      console.error('Profile fetch error:', error)
      set({
        error: error.response?.data?.message || 'Failed to fetch profile',
        isLoading: false,
      })
    }
  },
}))

export default useAuthStore
