import { useEffect, useState } from 'react'
import api from '../api'
import { Page } from '../components/Page'
import { TextAreaField, TextField, SelectField } from '../components/FormFields'
import { StatusMessage } from '../components/StatusMessage'

const initialState = {
  aisle: '',
  rack: '',
  bin: '',
  locationCode: '',
  type: 'STORAGE',
  maxCapacity: '',
  currentCapacity: '',
  active: 'true',
  blocked: 'false',
  barcode: '',
  warehouseId: '',
  remarks: '',
}

const LocationForm = () => {
  const [form, setForm] = useState(initialState)
  const [warehouses, setWarehouses] = useState([])
  const [errors, setErrors] = useState({}) // ✅ NEW
  const [status, setStatus] = useState(null)

  useEffect(() => {
    fetchWarehouses()
  }, [])

  const fetchWarehouses = async () => {
    try {
      const res = await api.get('/api/warehouses')
      setWarehouses(res.data)
    } catch {
      setWarehouses([])
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    let updatedForm = { ...form, [name]: value }

    if (name === 'aisle' || name === 'rack' || name === 'bin') {
      updatedForm.locationCode =
        `${updatedForm.aisle}-${updatedForm.rack}-${updatedForm.bin}`
    }

    setForm(updatedForm)

    // ✅ REMOVE ERROR WHEN USER TYPES
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // ================= VALIDATION =================
    const newErrors = {}

    if (!form.aisle.trim()) newErrors.aisle = 'Aisle is required'
    if (!form.rack.trim()) newErrors.rack = 'Rack is required'
    if (!form.bin.trim()) newErrors.bin = 'Bin is required'
    if (!form.warehouseId) newErrors.warehouseId = 'Warehouse is required'

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      setStatus(null)
      return
    }

    // ================= API =================
    try {
      await api.post('/api/locations/create', {
        aisle: form.aisle,
        rack: form.rack,
        bin: form.bin,
        locationCode: form.locationCode || null,
        type: form.type,
        maxCapacity: Number(form.maxCapacity || 0),
        currentCapacity: Number(form.currentCapacity || 0),
        active: form.active === 'true',
        blocked: form.blocked === 'true',
        barcode: form.barcode,
        warehouse: {
          id: Number(form.warehouseId)
        },
        remarks: form.remarks
      })

      setStatus({ type: 'success', message: 'Location created successfully' })

      setForm(initialState)
      setErrors({})

    } catch (err) {
      setStatus({
        type: 'error',
        message: err.response?.data?.message || 'Failed to create location',
      })
    }
  }

  return (
    <Page title="Locations" intro="Define storage locations within a warehouse.">
      <section className="panel">
        <div className="panel-header">
          <p className="eyebrow">Form</p>
          <h2>Location Details</h2>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <StatusMessage status={status} className="col-span-full" />

          {/* AISLE */}
          <TextField
            label="Aisle *"
            name="aisle"
            value={form.aisle}
            onChange={handleChange}
            error={errors.aisle}
          />

          {/* RACK */}
          <TextField
            label="Rack *"
            name="rack"
            value={form.rack}
            onChange={handleChange}
            error={errors.rack}
          />

          {/* BIN */}
          <TextField
            label="Bin *"
            name="bin"
            value={form.bin}
            onChange={handleChange}
            error={errors.bin}
          />

          <TextField
            label="Location Code"
            name="locationCode"
            value={form.locationCode}
            onChange={handleChange}
          />

          <SelectField
            label="Location Type"
            name="type"
            value={form.type}
            onChange={handleChange}
            options={[
              { value: 'STORAGE', label: 'Storage' },
              { value: 'PICKING', label: 'Picking' },
              { value: 'RECEIVING', label: 'Receiving' },
            ]}
          />

          <TextField
            label="Max Capacity"
            name="maxCapacity"
            type="number"
            value={form.maxCapacity}
            onChange={handleChange}
          />

          <TextField
            label="Current Capacity"
            name="currentCapacity"
            type="number"
            value={form.currentCapacity}
            onChange={handleChange}
          />

          <SelectField
            label="Active"
            name="active"
            value={form.active}
            onChange={handleChange}
            options={[
              { value: 'true', label: 'Yes' },
              { value: 'false', label: 'No' },
            ]}
          />

          <SelectField
            label="Blocked"
            name="blocked"
            value={form.blocked}
            onChange={handleChange}
            options={[
              { value: 'false', label: 'No' },
              { value: 'true', label: 'Yes' },
            ]}
          />

          <TextField
            label="Barcode"
            name="barcode"
            value={form.barcode}
            onChange={handleChange}
          />

          {/* WAREHOUSE */}
          <SelectField
            label="Warehouse *"
            name="warehouseId"
            value={form.warehouseId}
            onChange={handleChange}
            error={errors.warehouseId}
            options={[
              { value: '', label: 'Select Warehouse' },
              ...warehouses.map(w => ({
                value: w.id,
                label: w.name,
              })),
            ]}
          />

          <TextAreaField
            label="Remarks"
            name="remarks"
            value={form.remarks}
            onChange={handleChange}
            className="col-span-full"
          />

          <div className="actions">
            <button className="primary" type="submit">
              Save Location
            </button>
          </div>

        </form>
      </section>
    </Page>
  )
}

export default LocationForm
