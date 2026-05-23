import api from '../../api'

// GET WORK ORDERS
export const getWorkOrders = async () => {
  const res = await api.get('/api/work-orders/getall')
  return res.data
}

// CREATE SCHEDULE
export const createProductionSchedule = async (data) => {
  const res = await api.post('/api/production-schedules/create', data)
  return res.data
}