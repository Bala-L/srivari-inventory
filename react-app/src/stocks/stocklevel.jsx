import { useEffect, useState } from 'react'
import { Page } from '../components/Page'
import { TextField, SelectField } from '../components/FormFields'
import { StatusMessage } from '../components/StatusMessage'

// ✅ SERVICE IMPORT
import {
  getItems,
  getWarehouses,
  createStock
} from '../services/StocksServices/StockLevelService'

const initialState = {
  item: '',
  warehouse: '',
  quantity: '',
  minLevel: '',
  maxLevel: '',
  status: 'Normal',
}

export default function StockLevelForm() {

  const [formData, setFormData] = useState(initialState)
  const [items, setItems] = useState([])
  const [warehouses, setWarehouses] = useState([])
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

    if (!formData.item)
      nextErrors.item = 'Select Item'

    if (!formData.warehouse)
      nextErrors.warehouse = 'Select Warehouse'

    if (formData.quantity && Number(formData.quantity) < 0)
      nextErrors.quantity = 'Cannot be negative'

    if (formData.minLevel && Number(formData.minLevel) < 0)
      nextErrors.minLevel = 'Cannot be negative'

    if (formData.maxLevel && Number(formData.maxLevel) < 0)
      nextErrors.maxLevel = 'Cannot be negative'

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus(null)
      return
    }

    try {
      await createStock({
        item: { id: Number(formData.item) },
        warehouse: { id: Number(formData.warehouse) },
        quantity: formData.quantity ? Number(formData.quantity) : 0,
        minLevel: formData.minLevel ? Number(formData.minLevel) : 0,
        maxLevel: formData.maxLevel ? Number(formData.maxLevel) : 0,
        status: formData.status
      })

      setStatus({ type: 'success', message: 'Stock created successfully' })

      setFormData(initialState)
      setErrors({})

    } catch (err) {
      setStatus({ type: 'error', message: err?.response?.data || 'Failed' })
    }
  }

  // ================= UI =================
  return (
    <Page title="Stock Levels" intro="Track minimum and maximum thresholds.">

      <section className="panel">
        <div className="panel-header">
          <h2>Stock Level Form</h2>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <StatusMessage status={status} className="col-span-full" />

          <SelectField
            label="Item *"
            name="item"
            value={formData.item}
            onChange={handleChange}
            error={errors.item}
            options={[
              { value: '', label: 'Select Item' },
              ...items.map(i => ({ value: i.id, label: i.name }))
            ]}
          />

          <SelectField
            label="Warehouse *"
            name="warehouse"
            value={formData.warehouse}
            onChange={handleChange}
            error={errors.warehouse}
            options={[
              { value: '', label: 'Select Warehouse' },
              ...warehouses.map(w => ({ value: w.id, label: w.name }))
            ]}
          />

          <TextField
            label="Quantity"
            name="quantity"
            type="number"
            value={formData.quantity}
            onChange={handleChange}
            error={errors.quantity}
          />

          <TextField
            label="Min Level"
            name="minLevel"
            type="number"
            value={formData.minLevel}
            onChange={handleChange}
            error={errors.minLevel}
          />

          <TextField
            label="Max Level"
            name="maxLevel"
            type="number"
            value={formData.maxLevel}
            onChange={handleChange}
            error={errors.maxLevel}
          />

          <SelectField
            label="Status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            options={[
              { value: 'Normal', label: 'Normal' },
              { value: 'Low', label: 'Low' },
              { value: 'Critical', label: 'Critical' },
              { value: 'Overstock', label: 'Overstock' },
            ]}
          />

          {/* ✅ FIXED BUTTON ALIGNMENT */}
          <div className="col-span-full flex justify-end mt-6">
            <button className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl">
              Save Stock Level
            </button>
          </div>

        </form>
      </section>
    </Page>
  )
}
