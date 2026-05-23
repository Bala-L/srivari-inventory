import api from '../../api'

// INVENTORY ACCURACY REPORT
export const getAccuracyReport = async () => {
  const res = await api.get('/api/reports/accuracy')
  return res.data
}