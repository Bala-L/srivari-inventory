import api from '../../api'

// CREATE PRODUCTION PLAN
export const createProductionPlan = async (data) => {
  const res = await api.post('/api/production-plans/create', data)
  return res.data
}