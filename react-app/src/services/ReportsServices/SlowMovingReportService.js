import api from '../../api'

// SLOW MOVING REPORT
export const getSlowMovingReport = async () => {
  const res = await api.get('/api/reports/slow-moving')
  return res.data
}