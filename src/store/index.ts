import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import axios from 'axios'

// ─── Types ───────────────────────────────────────────────────────────────────

interface AuthState {
  token: string | null
  user: any | null
  isAuthenticated: boolean
  loading: boolean
  error: string | null
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
}

interface UsersState {
  users: any[]
  total: number
  currentUser: any | null
  loading: boolean
  error: string | null
  // Cache: avoid repeat API calls — key = "limit-skip-search"
  cache: Record<string, { users: any[]; total: number }>
  fetchUsers: (limit?: number, skip?: number, search?: string) => Promise<void>
  fetchUserById: (id: number) => Promise<void>
}

interface ProductsState {
  products: any[]
  total: number
  currentProduct: any | null
  categories: string[]
  loading: boolean
  error: string | null
  // Cache: avoid repeat API calls — key = "limit-skip-search-category"
  cache: Record<string, { products: any[]; total: number }>
  fetchProducts: (limit?: number, skip?: number, search?: string, category?: string) => Promise<void>
  fetchProductById: (id: number) => Promise<void>
  fetchCategories: () => Promise<void>
}

const BASE = 'https://dummyjson.com'

// ─── Auth Store ──────────────────────────────────────────────────────────────
// Why Zustand: simple, small footprint, built-in async actions, no boilerplate
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      loading: false,
      error: null,

      login: async (username, password) => {
        set({ loading: true, error: null })
        try {
          const { data } = await axios.post(`${BASE}/auth/login`, {
            username,
            password,
            expiresInMins: 60,
          })
          set({
            token: data.token,
            user: data,
            isAuthenticated: true,
            loading: false,
          })
          return true
        } catch (err: any) {
          set({
            loading: false,
            error: err?.response?.data?.message || 'Invalid credentials',
          })
          return false
        }
      },

      logout: () => {
        set({ token: null, user: null, isAuthenticated: false })
      },
    }),
    { name: 'auth-storage' }
  )
)

// ─── Users Store ─────────────────────────────────────────────────────────────
export const useUsersStore = create<UsersState>()((set, get) => ({
  users: [],
  total: 0,
  currentUser: null,
  loading: false,
  error: null,
  cache: {},

  fetchUsers: async (limit = 10, skip = 0, search = '') => {
    const cacheKey = `${limit}-${skip}-${search}`
    const cached = get().cache[cacheKey]

    // Caching strategy: store list results in Zustand to avoid repeat API calls
    if (cached) {
      set({ users: cached.users, total: cached.total })
      return
    }

    set({ loading: true, error: null })
    try {
      const url = search
        ? `${BASE}/users/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`
        : `${BASE}/users?limit=${limit}&skip=${skip}`

      const { data } = await axios.get(url)
      const result = { users: data.users, total: data.total }
      set((state) => ({
        ...result,
        loading: false,
        cache: { ...state.cache, [cacheKey]: result },
      }))
    } catch (err: any) {
      set({ loading: false, error: 'Failed to fetch users' })
    }
  },

  fetchUserById: async (id) => {
    set({ loading: true, error: null, currentUser: null })
    try {
      const { data } = await axios.get(`${BASE}/users/${id}`)
      set({ currentUser: data, loading: false })
    } catch {
      set({ loading: false, error: 'User not found' })
    }
  },
}))

// ─── Products Store ───────────────────────────────────────────────────────────
export const useProductsStore = create<ProductsState>()((set, get) => ({
  products: [],
  total: 0,
  currentProduct: null,
  categories: [],
  loading: false,
  error: null,
  cache: {},

  fetchProducts: async (limit = 10, skip = 0, search = '', category = '') => {
    const cacheKey = `${limit}-${skip}-${search}-${category}`
    const cached = get().cache[cacheKey]

    // Caching strategy: store list results in Zustand to avoid repeat API calls
    if (cached) {
      set({ products: cached.products, total: cached.total })
      return
    }

    set({ loading: true, error: null })
    try {
      let url = `${BASE}/products?limit=${limit}&skip=${skip}`
      if (search) url = `${BASE}/products/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`
      if (category) url = `${BASE}/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`

      const { data } = await axios.get(url)
      const result = { products: data.products, total: data.total }
      set((state) => ({
        ...result,
        loading: false,
        cache: { ...state.cache, [cacheKey]: result },
      }))
    } catch {
      set({ loading: false, error: 'Failed to fetch products' })
    }
  },

  fetchProductById: async (id) => {
    set({ loading: true, error: null, currentProduct: null })
    try {
      const { data } = await axios.get(`${BASE}/products/${id}`)
      set({ currentProduct: data, loading: false })
    } catch {
      set({ loading: false, error: 'Product not found' })
    }
  },

  fetchCategories: async () => {
    try {
      const { data } = await axios.get(`${BASE}/products/categories`)
      // API returns array of objects {slug, name, url}
      const cats = Array.isArray(data)
        ? data.map((c: any) => (typeof c === 'string' ? c : c.slug))
        : []
      set({ categories: cats })
    } catch {
      set({ categories: [] })
    }
  },
}))
