export interface Product {
  id: string
  title: string
  description?: string
  price: number
  image?: string
  category?: string
  inStock: boolean
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
}