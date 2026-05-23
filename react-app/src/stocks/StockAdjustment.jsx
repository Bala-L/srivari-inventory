import { useEffect, useState } from 'react'
import { Page } from '../components/Page'
import { TextAreaField, TextField, SelectField } from '../components/FormFields'
import { StatusMessage } from '../components/StatusMessage'

// ✅ SERVICE IMPORT (your structure)
import {
  getItems,
  getWarehouses,
  getStocks,
  adjustStock
} from '../services/StocksServices/stockAdjustmentService'

const initialState = {
  item: '',
  warehouse: '',
  stockId: '',
  currentQty: '',
  adjustmentQty: '',
  adjustmentType: 'Increase',
  reason: '',
  adjustedBy: '',
  adjustmentDate: '',
  remarks: '',
}

export default function StockAdjustmentForm() {

  const [formData, setFormData] = useState(initialState)
  const [items, setItems] = useState([])
  const [warehouses, setWarehouses] = useState([])
  const [stocks, setStocks] = useState([])
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  useEffect(() => {
    fetchItems()
    fetchWarehouses()
    fetchStocks()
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

  const fetchStocks = async () => {
    try {
      const data = await getStocks()
      setStocks(data)
    } catch {
      setStocks([])
    }
  }

  // ================= HANDLE CHANGE =================
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    // clear error
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }

    // 🔥 auto detect stock
    if (name === 'item' || name === 'warehouse') {

      const selectedItem = name === 'item' ? value : formData.item
      const selectedWarehouse = name === 'warehouse' ? value : formData.warehouse

      const stock = stocks.find(s =>
        s.item?.id == selectedItem &&
        s.warehouse?.id == selectedWarehouse
      )

      if (stock) {
        setFormData(prev => ({
          ...prev,
          stockId: stock.id,
          currentQty: stock.quantity
        }))
      }
    }
  }

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault()

    const nextErrors = {}

    if (!formData.item)
      nextErrors.item = 'Please select Item'

    if (!formData.warehouse)
      nextErrors.warehouse = 'Please select Warehouse'

    if (!formData.adjustmentQty)
      nextErrors.adjustmentQty = 'Enter quantity'
    else if (Number(formData.adjustmentQty) <= 0)
      nextErrors.adjustmentQty = 'Must be greater than 0'

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus(null)
      return
    }

    if (!formData.stockId) {
      setStatus({ type: 'warning', message: 'Stock not found' })
      return
    }

    const current = Number(formData.currentQty)
    const adjust = Number(formData.adjustmentQty)

    let newQty =
      formData.adjustmentType === 'Increase'
        ? current + adjust
        : current - adjust

    if (newQty < 0) {
      setStatus({ type: 'error', message: 'Quantity cannot be negative' })
      return
    }

    try {
      await adjustStock(formData.stockId, newQty)

      setStatus({ type: 'success', message: 'Stock adjusted successfully' })

      setFormData(initialState)
      setErrors({})

    } catch (err) {
      setStatus({ type: 'error', message: err?.response?.data || 'Failed to adjust stock' })
    }
  }

  // ================= UI =================
  return (
    <Page title="Stock Adjustment" intro="Record manual stock corrections.">

      <section className="panel">
        <div className="panel-header">
          <h2>Stock Adjustment Form</h2>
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
            label="Current Quantity"
            name="currentQty"
            value={formData.currentQty}
            readOnly
          />

          <TextField
            label="Adjustment Quantity *"
            name="adjustmentQty"
            type="number"
            value={formData.adjustmentQty}
            onChange={handleChange}
            error={errors.adjustmentQty}
          />

          <SelectField
            label="Adjustment Type"
            name="adjustmentType"
            value={formData.adjustmentType}
            onChange={handleChange}
            options={[
              { value: 'Increase', label: 'Increase' },
              { value: 'Decrease', label: 'Decrease' },
            ]}
          />

          <TextField
            label="Reason"
            name="reason"
            value={formData.reason}
            onChange={handleChange}
          />

          <TextField
            label="Adjusted By"
            name="adjustedBy"
            value={formData.adjustedBy}
            onChange={handleChange}
          />

          <TextField
            label="Adjustment Date"
            name="adjustmentDate"
            type="datetime-local"
            value={formData.adjustmentDate}
            onChange={handleChange}
          />

          <TextAreaField
            label="Remarks"
            name="remarks"
            value={formData.remarks}
            onChange={handleChange}
            className="col-span-full"
          />

          {/* ✅ BUTTON FIXED */}
          <div className="col-span-full flex justify-end mt-6">
            <button className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl">
              Save Adjustment
            </button>
          </div>

        </form>
      </section>
    </Page>
  )
}
