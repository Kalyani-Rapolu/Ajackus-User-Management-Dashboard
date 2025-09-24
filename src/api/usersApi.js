import axios from 'axios'

const BASE = 'https://jsonplaceholder.typicode.com/users'

export default {
  getAll: async () => {
    const res = await axios.get(BASE)
    return res.data
  },
  create: async (payload) => {
    const res = await axios.post(BASE, payload)
    return res.data
  },
  update: async (id, payload) => {
    const res = await axios.put(`${BASE}/${id}`, payload)
    return res.data
  },
  remove: async (id) => {
    const res = await axios.delete(`${BASE}/${id}`)
    return res.data
  },
}
