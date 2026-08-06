import api from './api'
import { mockUser } from '../data/mockFiles'

// Mock auth. The real backend will use JWT (POST /api/auth/register, /login, GET /me).
// The token is stored only to demonstrate the request flow — it is NOT secure auth.
const AUTH_KEY = 'cloudbox_token'
const USER_KEY = 'cloudbox_user'

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms))

export async function login({ email, password }) {
  await delay()
  if (!email || !password) {
    throw { message: 'Email and password are required.' }
  }
  const token = `mock.${btoa(email)}.token`
  const user = { ...mockUser, email }
  localStorage.setItem(AUTH_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
  return { token, user }
}

export async function register({ name, email, password }) {
  await delay()
  if (!name || !email || !password) {
    throw { message: 'All fields are required.' }
  }
  const token = `mock.${btoa(email)}.token`
  const initials = name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()
  const user = { id: 'local-user', name, email, initials }
  localStorage.setItem(AUTH_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
  return { token, user }
}

export async function me() {
  await delay(150)
  const raw = localStorage.getItem(USER_KEY)
  if (!raw) throw { message: 'Not authenticated' }
  return JSON.parse(raw)
}

export function logout() {
  localStorage.removeItem(AUTH_KEY)
  localStorage.removeItem(USER_KEY)
}

export function getStoredUser() {
  const raw = localStorage.getItem(USER_KEY)
  return raw ? JSON.parse(raw) : null
}

export function getToken() {
  return localStorage.getItem(AUTH_KEY)
}

// Real implementations (ready to switch on):
export const realLogin = (creds) => api.post('/auth/login', creds).then((r) => r.data)
export const realRegister = (creds) => api.post('/auth/register', creds).then((r) => r.data)
export const realMe = () => api.get('/auth/me').then((r) => r.data)
