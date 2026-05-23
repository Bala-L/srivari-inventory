import api from '../../api'

// GET VALUATION REPORT
export const getValuationReport = async () => {
  const res = await api.get('/api/reports/valuation')
  return res.data
}