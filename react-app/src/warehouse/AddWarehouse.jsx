import { useState } from 'react'
import { Page } from '../components/Page'
import { TextField, SelectField } from '../components/FormFields'
import { StatusMessage } from '../components/StatusMessage'

// ✅ SERVICE IMPORT (your structure)
import { createWarehouse } from '../services/WarehouseServices/WarehouseService'

const initialWarehouse = {
  name: '',
  code: '',
  location: '',
  capacity: '',
  utilizedCapacity: '',
  manager: '',
  type: 'STORAGE',
  status: 'true',
}

export default function WarehouseForm() {

  const [warehouse, setWarehouse] = useState(initialWarehouse)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target

    setWarehouse(prev => ({
      ...prev,
      [name]: value
    }))

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const nextErrors = {}

    if (!warehouse.name.trim())
      nextErrors.name = 'Enter Warehouse Name'

    if (!warehouse.code.trim())
      nextErrors.code = 'Enter Warehouse Code'

    if (!warehouse.location.trim())
      nextErrors.location = 'Enter Location'

    if (warehouse.capacity && Number(warehouse.capacity) < 0)
      nextErrors.capacity = 'Cannot be negative'

    if (warehouse.utilizedCapacity && Number(warehouse.utilizedCapacity) < 0)
      nextErrors.utilizedCapacity = 'Invalid value'

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus(null)
      return
    }

    try {
      await createWarehouse({
        name: warehouse.name.trim(),
        code: warehouse.code.trim(),
        city: warehouse.location.trim(),

        capacity: warehouse.capacity
          ? Number(warehouse.capacity)
          : 0,

        utilizedCapacity: warehouse.utilizedCapacity
          ? Number(warehouse.utilizedCapacity)
          : 0,

        manager: warehouse.manager?.trim() || null,
        type: warehouse.type,
        active: warehouse.status === 'true',
      })

      setStatus({ type: 'success', message: 'Warehouse created successfully' })

      setWarehouse(initialWarehouse)
      setErrors({})

    } catch (err) {
      setStatus({ type: 'error', message: err?.response?.data || 'Failed' })
    }
  }

  return (
    <Page title="Add Warehouse" intro="Add and manage warehouses">

      <section className="panel">

        <div className="panel-header">
          <p className="eyebrow">FORM</p>
          <h2>Add New Warehouse</h2>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <StatusMessage status={status} className="col-span-full" />

          <TextField label="Warehouse Name *" name="name" value={warehouse.name} onChange={handleChange} error={errors.name} />

          <TextField label="Warehouse Code *" name="code" value={warehouse.code} onChange={handleChange} error={errors.code} />

          <TextField label="Location *" name="location" value={warehouse.location} onChange={handleChange} error={errors.location} />

          <TextField label="Capacity" name="capacity" type="number" value={warehouse.capacity} onChange={handleChange} error={errors.capacity} />

          <TextField label="Utilized Capacity" name="utilizedCapacity" type="number" value={warehouse.utilizedCapacity} onChange={handleChange} error={errors.utilizedCapacity} />

          <TextField label="Manager" name="manager" value={warehouse.manager} onChange={handleChange} />

          <SelectField
            label="Warehouse Type"
            name="type"
            value={warehouse.type}
            onChange={handleChange}
            options={[
              { value: 'STORAGE', label: 'STORAGE' },
              { value: 'DISTRIBUTION', label: 'DISTRIBUTION' },
              { value: 'PRODUCTION', label: 'PRODUCTION' },
              { value: 'RETURNS', label: 'RETURNS' },
            ]}
          />

          <SelectField
            label="Status"
            name="status"
            value={warehouse.status}
            onChange={handleChange}
            options={[
              { value: 'true', label: 'ACTIVE' },
              { value: 'false', label: 'INACTIVE' },
            ]}
          />

          {/* ✅ FIXED BUTTON */}
          <div className="col-span-full flex justify-end mt-6">
            <button className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl">
              Save Warehouse
            </button>
          </div>

        </form>
      </section>
    </Page>
  )
}
