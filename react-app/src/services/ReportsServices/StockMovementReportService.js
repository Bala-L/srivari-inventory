import api from '../../api'

// STOCK MOVEMENT REPORT
export const getStockMovementReport = async () => {
  const res = await api.get('/api/reports/movement')
  return res.data
}