import { useEffect, useState } from 'react'
import { Page } from '../components/Page'
import { TextField, SelectField } from '../components/FormFields'
import { StatusMessage } from '../components/StatusMessage'

// ✅ SERVICE IMPORT
import {
  getWorkOrders,
  createProductionSchedule
} from '../services/ProductionServices/ProductionScheduleService'

const initialState = {
  workOrderId: '',
  scheduledStartTime: '',
  scheduledEndTime: '',
  machine: '',
  operator: '',
  status: 'PLANNED',
  plannedQuantity: '',
}

export default function ProductionScheduleForm() {

  const [form, setForm] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [workOrders, setWorkOrders] = useState([])
  const [status, setStatus] = useState(null)

  useEffect(() => {
    fetchWorkOrders()
  }, [])

  // ================= FETCH =================
  const fetchWorkOrders = async () => {
    try {
      const data = await getWorkOrders()
      setWorkOrders(data)
    } catch {
      setWorkOrders([])
    }
  }

  // ================= CHANGE =================
  const handleChange = (e) => {
    const { name, value } = e.target

    if (name === 'workOrderId') {
      const selected = workOrders.find(w => String(w.id) === value)

      setForm(prev => ({
        ...prev,
        workOrderId: value,
        plannedQuantity: selected ? selected.quantity : ''
      }))
    } else {
      setForm(prev => ({ ...prev, [name]: value }))
    }

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault()

    const newErrors = {}

    if (!form.workOrderId) newErrors.workOrderId = "Work Order required"
    if (!form.scheduledStartTime) newErrors.scheduledStartTime = "Start time required"
    if (!form.machine.trim()) newErrors.machine = "Machine required"
    if (!form.operator.trim()) newErrors.operator = "Operator required"

    if (form.scheduledStartTime && form.scheduledEndTime &&
        form.scheduledStartTime > form.scheduledEndTime) {
      newErrors.scheduledEndTime = "End time must be after start"
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      setStatus(null)
      return
    }

    try {
      await createProductionSchedule({
        workOrder: { id: Number(form.workOrderId) },

        startTime: new Date(form.scheduledStartTime).toISOString(),

        endTime: form.scheduledEndTime
          ? new Date(form.scheduledEndTime).toISOString()
          : null,

        machine: form.machine,
        operator: form.operator,
        status: form.status,
        plannedQuantity: Number(form.plannedQuantity),

        producedQuantity: 0,
        priority: 2,
        shift: "Morning"
      })

      setStatus({ type: 'success', message: 'Production schedule created' })

      setForm(initialState)
      setErrors({})

    } catch (err) {
      setStatus({ type: 'error', message: err?.response?.data || 'Failed' })
    }
  }

  return (
    <Page title="Production Schedule" intro="Schedule work orders on machines.">

      <section className="panel">
        <div className="panel-header">
          <p className="eyebrow">FORM</p>
          <h2>Production Schedule Form</h2>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <StatusMessage status={status} className="col-span-full" />

          <SelectField label="Work Order *" name="workOrderId" value={form.workOrderId} onChange={handleChange} error={errors.workOrderId}
            options={[
              { value: '', label: 'Select Work Order' },
              ...workOrders.map(w => ({ value: w.id, label: `WO-${w.id}` }))
            ]}
          />

          <TextField label="Scheduled Start Time *" name="scheduledStartTime" type="datetime-local" value={form.scheduledStartTime} onChange={handleChange} error={errors.scheduledStartTime} />

          <TextField label="Scheduled End Time" name="scheduledEndTime" type="datetime-local" value={form.scheduledEndTime} onChange={handleChange} error={errors.scheduledEndTime} />

          <TextField label="Machine *" name="machine" value={form.machine} onChange={handleChange} error={errors.machine} />

          <TextField label="Operator *" name="operator" value={form.operator} onChange={handleChange} error={errors.operator} />

          <SelectField label="Status" name="status" value={form.status} onChange={handleChange}
            options={[
              { value: 'PLANNED', label: 'Planned' },
              { value: 'IN_PROGRESS', label: 'In Progress' },
              { value: 'COMPLETED', label: 'Completed' },
              { value: 'DELAYED', label: 'Delayed' },
            ]}
          />

          <TextField label="Planned Quantity" name="plannedQuantity" value={form.plannedQuantity} readOnly />

          {/* ✅ FIXED BUTTON */}
          <div className="col-span-full flex justify-end mt-6">
            <button className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl">
              Save Production Schedule
            </button>
          </div>

        </form>
      </section>
    </Page>
  )
}
