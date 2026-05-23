import { useEffect, useState } from 'react'
import DataTable from '../components/DataTable'
import { SelectField, TextField } from '../components/FormFields'
import { Page } from '../components/Page'
import { StatusMessage } from '../components/StatusMessage'

// ✅ SERVICE
import {
  getMRPDropdowns,
  runMRP
} from '../services/ProductionServices/MRPService'

export default function MRP() {

  const [form, setForm] = useState({
    productId: '',
    quantity: '',
    warehouseId: '',
    requiredDate: '',
    priority: '2',
    demandType: 'SALES_ORDER',
    referenceId: '',
    simulation: 'true',
  })

  const [errors, setErrors] = useState({})
  const [products, setProducts] = useState([])
  const [warehouses, setWarehouses] = useState([])
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null)

  useEffect(() => {
    fetchDropdowns()
  }, [])

  // ================= FETCH =================
  const fetchDropdowns = async () => {
    try {
      const data = await getMRPDropdowns()
      setProducts(data.products || [])
      setWarehouses(data.warehouses || [])
    } catch {
      setProducts([])
      setWarehouses([])
    }
  }

  // ================= CHANGE =================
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
    if (!form.quantity) newErrors.quantity = "Quantity required"
    if (!form.warehouseId) newErrors.warehouseId = "Warehouse required"

    if (form.quantity && Number(form.quantity) <= 0) {
      newErrors.quantity = "Quantity must be > 0"
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      setStatus(null)
      return
    }

    try {
      setLoading(true)

      const data = await runMRP({
        productId: Number(form.productId),
        quantity: Number(form.quantity),
        warehouseId: Number(form.warehouseId),
        requiredDate: form.requiredDate || null,
        priority: Number(form.priority),
        demandType: form.demandType,
        referenceId: form.referenceId ? Number(form.referenceId) : null,
        simulation: form.simulation === 'true'
      })

      if (!data || data.length === 0) {
        setRows([])
        setStatus({ type: 'warning', message: 'No BOM / no data found' })
        return
      }

      const mapped = data.map(r => ({
        Component: r.componentName,
        'Required Qty': r.requiredQty,
        'Available Qty': r.availableQty,
        Shortage: r.shortage
      }))

      setRows(mapped)

      setStatus({ type: 'success', message: 'MRP calculated' })

    } catch (err) {
      setStatus({ type: 'error', message: err?.response?.data || 'MRP failed' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Page title="MRP" intro="Material Requirement Planning (Live Backend)">

      <section className="panel">
        <div className="panel-header">
          <p className="eyebrow">FORM</p>
          <h2>MRP Planning Request</h2>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <StatusMessage status={status} className="col-span-full" />

          <SelectField label="Product *" name="productId" value={form.productId} onChange={handleChange} error={errors.productId}
            options={[{ value: '', label: 'Select Product' }, ...products.map(p => ({ value: p.id, label: p.name }))]} />

          <TextField label="Quantity *" name="quantity" type="number" value={form.quantity} onChange={handleChange} error={errors.quantity} />

          <SelectField label="Warehouse *" name="warehouseId" value={form.warehouseId} onChange={handleChange} error={errors.warehouseId}
            options={[{ value: '', label: 'Select Warehouse' }, ...warehouses.map(w => ({ value: w.id, label: w.name }))]} />

          <TextField label="Required Date" name="requiredDate" type="datetime-local" value={form.requiredDate} onChange={handleChange} />

          <SelectField label="Priority" name="priority" value={form.priority} onChange={handleChange}
            options={[
              { value: '1', label: 'High' },
              { value: '2', label: 'Medium' },
              { value: '3', label: 'Low' },
            ]}
          />

          <SelectField label="Demand Type" name="demandType" value={form.demandType} onChange={handleChange}
            options={[
              { value: 'SALES_ORDER', label: 'Sales Order' },
              { value: 'WORK_ORDER', label: 'Work Order' },
              { value: 'FORECAST', label: 'Forecast' },
            ]}
          />

          <TextField label="Reference ID" name="referenceId" type="number" value={form.referenceId} onChange={handleChange} />

          <SelectField label="Simulation" name="simulation" value={form.simulation} onChange={handleChange}
            options={[
              { value: 'true', label: 'Yes (Dry Run)' },
              { value: 'false', label: 'No (Execute)' },
            ]}
          />

          {/* ✅ FIXED BUTTON */}
          <div className="col-span-full flex justify-end mt-6">
            <button
              className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Running...' : 'Run MRP'}
            </button>
          </div>

        </form>
      </section>

      <section className="panel mt-10">
        <div className="panel-header">
          <p className="eyebrow">TABLE</p>
          <h2>MRP Result</h2>
        </div>

        <DataTable
          columns={[
            'Component',
            'Required Qty',
            'Available Qty',
            'Shortage'
          ]}
          rows={rows}
        />
      </section>

    </Page>
  )
}
