import api from '../../api'

// GET DROPDOWNS
export const getMRPDropdowns = async () => {
  const [products, warehouses] = await Promise.all([
    api.get('/api/items/getall'),
    api.get('/api/warehouses')
  ])

  return {
    products: products.data,
    warehouses: warehouses.data
  }
}

// RUN MRP
export const runMRP = async (data) => {
  const res = await api.post('/api/mrp/calculate', data)
  return res.data
}