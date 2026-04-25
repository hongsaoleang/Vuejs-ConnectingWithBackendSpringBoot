import axios from 'axios'

const API = axios.create({
  // Matches your Java @RequestMapping("/api/product")
  baseURL: 'http://localhost:8080/api/product',
  headers: { 'Content-Type': 'application/json' },
})

export default {
  // Use empty strings '' instead of '/' for the base path
  getAll: () => API.get(''),

  // This calls the GET mapping with ID we added to Java
  getOne: (id) => API.get(`/${id}`),

  create: (data) => API.post('', data),

  update: (id, data) => API.put(`/${id}`, data),

  delete: (id) => API.delete(`/${id}`),
}
