import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
  timeout: 10000,
})

export async function getStoritve() {
  const { data } = await api.get('/storitve')
  return data
}

export async function getStoritev(id) {
  const { data } = await api.get(`/storitve/${id}`)
  return data
}

export async function getDogodki() {
  const { data } = await api.get('/dogodki')
  return data
}
