import { useState } from 'react'
import { Page } from '../components/Page'
import { TextAreaField, TextField, SelectField } from '../components/FormFields'
import { StatusMessage } from '../components/StatusMessage'

// ✅ SERVICE IMPORT
import { createProductionPlan } from '../services/ProductionServices/ProductionPlanService'

const initialState = {
  planCode: '',
  description: '',
  startDate: '',
  endDate: '',
  status: 'PLANNED',
  plant: '',
  priority: 'MEDIUM',
  estimatedCost: '',
  workOrders: '',
}

export default function ProductionPlanningForm() {

  const [form, setForm] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm(prev => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault()

    const newErrors = {}

    if (!form.planCode.trim()) newErrors.planCode = "Plan Code required"
    if (!form.plant.trim()) newErrors.plant = "Plant required"
    if (!form.startDate) newErrors.startDate = "Start date required"
    if (!form.endDate) newErrors.endDate = "End date required"

    if (form.startDate && form.endDate && form.startDate > form.endDate) {
      newErrors.endDate = "End date must be after start date"
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      setStatus(null)
      return
    }

    try {
      await createProductionPlan({

        planCode: form.planCode,
        plant: form.plant,
        description: form.description,

        plannedStartDate: new Date(form.startDate).toISOString(),
        plannedEndDate: new Date(form.endDate).toISOString(),

        status: form.status,
        priority: form.priority,

        estimatedCost: form.estimatedCost
          ? Number(form.estimatedCost)
          : null,

        remarks: form.workOrders
      })

      setStatus({ type: 'success', message: 'Production plan saved' })

      setForm(initialState)
      setErrors({})

    } catch (err) {
      setStatus({ type: 'error', message: err?.response?.data || 'Failed' })
    }
  }

  return (
    <Page title="Production Planning" intro="Plan production windows and priorities.">

      <section className="panel">
        <div className="panel-header">
          <p className="eyebrow">FORM</p>
          <h2>Production Planning Form</h2>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <StatusMessage status={status} className="col-span-full" />

          <TextField label="Plan Code *" name="planCode" value={form.planCode} onChange={handleChange} error={errors.planCode} />

          <TextField label="Plant *" name="plant" value={form.plant} onChange={handleChange} error={errors.plant} />

          <TextField label="Start Date *" name="startDate" type="date" value={form.startDate} onChange={handleChange} error={errors.startDate} />

          <TextField label="End Date *" name="endDate" type="date" value={form.endDate} onChange={handleChange} error={errors.endDate} />

          <SelectField label="Status" name="status" value={form.status} onChange={handleChange}
            options={[
              { value: 'PLANNED', label: 'Planned' },
              { value: 'IN_PROGRESS', label: 'In Progress' },
              { value: 'COMPLETED', label: 'Completed' },
              { value: 'CANCELLED', label: 'Cancelled' },
            ]}
          />

          <SelectField label="Priority" name="priority" value={form.priority} onChange={handleChange}
            options={[
              { value: 'LOW', label: 'Low' },
              { value: 'MEDIUM', label: 'Medium' },
              { value: 'HIGH', label: 'High' },
            ]}
          />

          <TextField label="Estimated Cost" name="estimatedCost" type="number" value={form.estimatedCost} onChange={handleChange} />

          <TextAreaField label="Description" name="description" value={form.description} onChange={handleChange} className="col-span-full" />

          <TextAreaField label="Work Orders" name="workOrders" value={form.workOrders} onChange={handleChange} className="col-span-full" />

          {/* ✅ FIXED BUTTON */}
          <div className="col-span-full flex justify-end mt-6">
            <button className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl">
              Save Production Plan
            </button>
          </div>

        </form>
      </section>

    </Page>
  )
}
