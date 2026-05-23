import { useEffect, useState } from 'react'
import { Page } from '../components/Page'
import { TextAreaField, TextField, SelectField } from '../components/FormFields'
import { StatusMessage } from '../components/StatusMessage'

// ✅ SERVICE
import {
  getItems,
  getWarehouses,
  transferStock
} from '../services/StocksServices/StockTranferService'

const initialState = {
  itemId: '',
  qty: '',
  fromWarehouse: '',
  toWarehouse: '',
  date: '',
  status: 'Pending',
  remarks: '',
}

export default function StockTransferForm() {

  const [formData, setFormData] = useState(initialState)
  const [items, setItems] = useState([])
  const [warehouses, setWarehouses] = useState([])
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  useEffect(() => {
    fetchItems()
    fetchWarehouses()
  }, [])

  // ================= FETCH =================
  const fetchItems = async () => {
    try {
      const data = await getItems()
      setItems(data)
    } catch {
      setItems([])
    }
  }

  const fetchWarehouses = async () => {
    try {
      const data = await getWarehouses()
      setWarehouses(data)
    } catch {
      setWarehouses([])
    }
  }

  // ================= CHANGE =================
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData(prev => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault()

    const nextErrors = {}

    if (!formData.itemId)
      nextErrors.itemId = 'Select Item'

    if (!formData.qty)
      nextErrors.qty = 'Enter Quantity'
    else if (Number(formData.qty) <= 0)
      nextErrors.qty = 'Must be > 0'

    if (!formData.fromWarehouse)
      nextErrors.fromWarehouse = 'Select source warehouse'

    if (!formData.toWarehouse)
      nextErrors.toWarehouse = 'Select destination warehouse'

    if (formData.fromWarehouse === formData.toWarehouse)
      nextErrors.toWarehouse = 'Cannot be same warehouse'

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus(null)
      return
    }

    try {
      setLoading(true)

      await transferStock({
        itemId: Number(formData.itemId),
        fromWarehouse: Number(formData.fromWarehouse),
        toWarehouse: Number(formData.toWarehouse),
        qty: Number(formData.qty),
        date: formData.date,
        status: formData.status,
        remarks: formData.remarks,
        action: "TRANSFER"
      })

      setStatus({ type: 'success', message: 'Stock transferred successfully' })

      setFormData(initialState)
      setErrors({})

    } catch (err) {
      setStatus({ type: 'error', message: err?.response?.data || 'Transfer failed' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Page title="Stock Transfer" intro="Move stock between warehouses.">

      <section className="panel">
        <div className="panel-header">
          <p className="eyebrow">FORM</p>
          <h2>Stock Transfer Form</h2>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <StatusMessage status={status} className="col-span-full" />

          <SelectField
            label="Item *"
            name="itemId"
            value={formData.itemId}
            onChange={handleChange}
            error={errors.itemId}
            options={[
              { value: '', label: 'Select Item' },
              ...items.map(i => ({ value: i.id, label: i.name }))
            ]}
          />

          <TextField
            label="Quantity *"
            name="qty"
            type="number"
            value={formData.qty}
            onChange={handleChange}
            error={errors.qty}
          />

          <SelectField
            label="From Warehouse *"
            name="fromWarehouse"
            value={formData.fromWarehouse}
            onChange={handleChange}
            error={errors.fromWarehouse}
            options={[
              { value: '', label: 'Select Source Warehouse' },
              ...warehouses.map(w => ({ value: w.id, label: w.name }))
            ]}
          />

          <SelectField
            label="To Warehouse *"
            name="toWarehouse"
            value={formData.toWarehouse}
            onChange={handleChange}
            error={errors.toWarehouse}
            options={[
              { value: '', label: 'Select Destination Warehouse' },
              ...warehouses.map(w => ({ value: w.id, label: w.name }))
            ]}
          />

          <TextField
            label="Transfer Date"
            name="date"
            type="datetime-local"
            value={formData.date}
            onChange={handleChange}
          />

          <SelectField
            label="Status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            options={[
              { value: 'Pending', label: 'Pending' },
              { value: 'Completed', label: 'Completed' },
              { value: 'Cancelled', label: 'Cancelled' },
            ]}
          />

          <TextAreaField
            label="Remarks"
            name="remarks"
            value={formData.remarks}
            onChange={handleChange}
            className="col-span-full"
          />

          {/* ✅ FIXED BUTTON POSITION */}
          <div className="col-span-full flex justify-end mt-6">
            <button
              className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl"
              type="submit"
              disabled={loading}
            >
              {loading ? "Transferring..." : "Save Stock Transfer"}
            </button>
          </div>

        </form>
      </section>
    </Page>
  )
}
