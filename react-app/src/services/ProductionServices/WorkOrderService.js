import api from '../../api'

// GET ITEMS + WAREHOUSES
export const getWorkOrderData = async () => {
  const [items, warehouses] = await Promise.all([
    api.get('/api/items/getall'),
    api.get('/api/warehouses')
  ])

  return {
    items: items.data,
    warehouses: warehouses.data
  }
}

// CREATE WORK ORDER
export const createWorkOrder = async (data) => {
  const res = await api.post('/api/work-orders/create', data)
  return res.data
}