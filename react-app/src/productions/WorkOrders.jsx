import { useEffect, useState } from 'react'
import { Page } from '../components/Page'
import { TextField, SelectField, TextAreaField } from '../components/FormFields'
import { StatusMessage } from '../components/StatusMessage'

// ✅ SERVICE IMPORT
import {
  getWorkOrderData,
  createWorkOrder
} from '../services/ProductionServices/WorkOrderService'

const initialState = {
  quantity: '',
  productId: '',
  warehouseId: '',
  startDate: '',
  endDate: '',
  status: 'CREATED',
  remarks: '',
}

export default function WorkOrderForm() {

  const [form, setForm] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [items, setItems] = useState([])
  const [warehouses, setWarehouses] = useState([])
  const [status, setStatus] = useState(null)

  useEffect(() => {
    fetchData()
  }, [])

  // ================= FETCH =================
  const fetchData = async () => {
    try {
      const data = await getWorkOrderData()
      setItems(data.items)
      setWarehouses(data.warehouses)
    } catch {
      setItems([])
      setWarehouses([])
    }
  }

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

    if (!form.productId) newErrors.productId = "Product required"
    if (!form.warehouseId) newErrors.warehouseId = "Warehouse required"
    if (!form.quantity) newErrors.quantity = "Quantity required"
    if (!form.startDate) newErrors.startDate = "Start date required"

    if (form.startDate && form.endDate && form.startDate > form.endDate) {
      newErrors.endDate = "End date must be after start date"
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      setStatus(null)
      return
    }

    try {
      await createWorkOrder({
        product: { id: Number(form.productId) },
        warehouse: { id: Number(form.warehouseId) },
        quantity: Number(form.quantity),

        plannedStartDate: new Date(form.startDate).toISOString(),

        plannedEndDate: form.endDate
          ? new Date(form.endDate).toISOString()
          : null,

        remarks: form.remarks,
        priority: 2
      })

      setStatus({ type: 'success', message: 'Work order created' })

      setForm(initialState)
      setErrors({})

    } catch (err) {
      setStatus({ type: 'error', message: err?.response?.data || 'Failed' })
    }
  }

  return (
    <Page title="Work Orders" intro="Create work orders tied to production plans.">

      <section className="panel">
        <div className="panel-header">
          <p className="eyebrow">FORM</p>
          <h2>Work Order Form</h2>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <StatusMessage status={status} className="col-span-full" />

          <SelectField label="Product *" name="productId" value={form.productId} onChange={handleChange} error={errors.productId}
            options={[{ value: '', label: 'Select Product' }, ...items.map(i => ({ value: i.id, label: i.name }))]} />

          <SelectField label="Warehouse *" name="warehouseId" value={form.warehouseId} onChange={handleChange} error={errors.warehouseId}
            options={[{ value: '', label: 'Select Warehouse' }, ...warehouses.map(w => ({ value: w.id, label: w.name }))]} />

          <TextField label="Quantity *" name="quantity" type="number" value={form.quantity} onChange={handleChange} error={errors.quantity} />

          <TextField label="Start Date *" name="startDate" type="datetime-local" value={form.startDate} onChange={handleChange} error={errors.startDate} />

          <TextField label="End Date" name="endDate" type="datetime-local" value={form.endDate} onChange={handleChange} error={errors.endDate} />

          <SelectField label="Status" name="status" value={form.status} onChange={handleChange}
            options={[
              { value: 'CREATED', label: 'Created' },
              { value: 'RELEASED', label: 'Released' },
              { value: 'IN_PROGRESS', label: 'In Progress' },
              { value: 'COMPLETED', label: 'Completed' },
            ]}
          />

          <TextAreaField label="Remarks"  className="col-span-full" name="remarks" value={form.remarks} onChange={handleChange} />

          {/* ✅ FIXED BUTTON */}
          <div className="col-span-full flex justify-end mt-6">
            <button className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl">
              Save Work Order
            </button>
          </div>

        </form>
      </section>
    </Page>
  )
}
