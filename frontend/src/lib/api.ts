import axios from 'axios'

export const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

export type Product = {
  _id: string
  name: string
  price: number
  category: string
}
