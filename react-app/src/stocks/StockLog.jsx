import { useEffect, useState } from 'react'
import DataTable from '../components/DataTable'
import { SelectField, TextAreaField, TextField } from '../components/FormFields'
import { Page } from '../components/Page'
import { StatusMessage } from '../components/StatusMessage'

import {
  getStockLogData,
  createStockLog
} from '../services/StocksServices/StockLogService'

export default function StockLog() {

  const [form, setForm] = useState({
    itemId: '',
    warehouseId: '',
    locationId: '',
    type: 'IN',
    direction: 'IN',
    quantity: '',
    beforeQuantity: '',
    afterQuantity: '',
    unitCost: '',
    totalValue: '',
    referenceType: '',
    referenceId: '',
    reason: '',
    performedBy: '',
    movementDate: '',
    remarks: '',
  })

  const [items, setItems] = useState([])
  const [warehouses, setWarehouses] = useState([])
  const [locations, setLocations] = useState([])
  const [rows, setRows] = useState([])
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  useEffect(() => {
    fetchAll()
  }, [])

  const fetchAll = async () => {
    try {
      const data = await getStockLogData()

      setItems(data.items)
      setWarehouses(data.warehouses)
      setLocations(data.locations)

      setRows(
        data.logs.map(log => ({
          ID: log.id,
          Item: log.item?.name,
          Warehouse: log.warehouse?.name,
          Location: log.location?.locationCode,
          Type: log.type,
          Direction: log.direction,
          Qty: log.quantity,
          Before: log.beforeQuantity,
          After: log.afterQuantity,
          'Unit Cost': log.unitCost,
          'Total Value': log.totalValue,
          Reference: log.referenceType,
          'Performed By': log.performedBy,
          Date: log.movementDate?.split('T')[0],
        }))
      )

    } catch {
      setItems([])
      setWarehouses([])
      setLocations([])
      setRows([])
    }
  }

  useEffect(() => {
    const qty = Number(form.quantity) || 0
    const cost = Number(form.unitCost) || 0

    setForm(prev => ({
      ...prev,
      totalValue: qty && cost ? (qty * cost).toFixed(2) : ''
    }))
  }, [form.quantity, form.unitCost])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const nextErrors = {}

    if (!form.itemId) nextErrors.itemId = 'Select Item'
    if (!form.quantity) nextErrors.quantity = 'Enter Quantity'
    else if (Number(form.quantity) <= 0) nextErrors.quantity = 'Must be > 0'

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    try {
      await createStockLog({
        item: { id: Number(form.itemId) },
        warehouse: form.warehouseId ? { id: Number(form.warehouseId) } : null,
        location: form.locationId ? { id: Number(form.locationId) } : null,
        type: form.type,
        direction: form.direction,
        quantity: Number(form.quantity),
        beforeQuantity: Number(form.beforeQuantity || 0),
        afterQuantity: Number(form.afterQuantity || 0),
        unitCost: Number(form.unitCost || 0),
        referenceType: form.referenceType,
        referenceId: form.referenceId ? Number(form.referenceId) : null,
        reason: form.reason,
        performedBy: form.performedBy,
        remarks: form.remarks
      })

      setStatus({ type: 'success', message: 'Stock log saved' })
      fetchAll()

      setForm({
        itemId: '',
        warehouseId: '',
        locationId: '',
        type: 'IN',
        direction: 'IN',
        quantity: '',
        beforeQuantity: '',
        afterQuantity: '',
        unitCost: '',
        totalValue: '',
        referenceType: '',
        referenceId: '',
        reason: '',
        performedBy: '',
        movementDate: '',
        remarks: '',
      })

      setErrors({})

    } catch (err) {
      setStatus({ type: 'error', message: err?.response?.data || 'Failed' })
    }
  }

  return (
    <Page title="Stock Log" intro="All movements with backend integration">

      <section className="panel overflow-hidden">
        <form className="form-grid lg:grid-cols-3 xl:grid-cols-4 gap-4" onSubmit={handleSubmit}>
          <StatusMessage status={status} className="col-span-full" />

          <div className="max-w-[260px]">
            <SelectField label="Item *" name="itemId" value={form.itemId} onChange={handleChange} error={errors.itemId}
              options={[{ value: '', label: 'Select Item' }, ...items.map(i => ({ value: i.id, label: i.name }))]} />
          </div>

          <div className="max-w-[260px]">
            <SelectField label="Warehouse" name="warehouseId" value={form.warehouseId} onChange={handleChange}
              options={[{ value: '', label: 'Select Warehouse' }, ...warehouses.map(w => ({ value: w.id, label: w.name }))]} />
          </div>

          <div className="max-w-[260px]">
            <SelectField label="Location" name="locationId" value={form.locationId} onChange={handleChange}
              options={[{ value: '', label: 'Select Location' }, ...locations.map(l => ({ value: l.id, label: l.locationCode }))]} />
          </div>

          <div className="max-w-[200px]">
            <SelectField label="Type" name="type" value={form.type} onChange={handleChange}
              options={['IN','OUT','TRANSFER','ADJUSTMENT','RESERVE','RELEASE'].map(v => ({ value:v,label:v }))} />
          </div>

          <div className="max-w-[200px]">
            <SelectField label="Direction" name="direction" value={form.direction} onChange={handleChange}
              options={[{ value: 'IN', label: 'IN' }, { value: 'OUT', label: 'OUT' }]} />
          </div>

          <div className="max-w-[200px]">
            <TextField label="Quantity *" name="quantity" type="number" value={form.quantity} onChange={handleChange} error={errors.quantity} />
          </div>

          <div className="max-w-[200px]">
            <TextField label="Unit Cost" name="unitCost" type="number" value={form.unitCost} onChange={handleChange} />
          </div>

          <div className="max-w-[200px]">
            <TextField label="Total" name="totalValue" value={form.totalValue} readOnly />
          </div>

          <TextAreaField label="Remarks" name="remarks" value={form.remarks} onChange={handleChange} className="col-span-full"/>

          <div className="col-span-full flex justify-end mt-4">
            <button className="px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg">
              Save
            </button>
          </div>

        </form>
      </section>

      <section className="panel mt-8 overflow-hidden">
        <DataTable
          columns={[
            'ID','Item','Warehouse','Location','Type','Direction',
            'Qty','Before','After','Unit Cost','Total Value',
            'Reference','Performed By','Date'
          ]}
          rows={rows}
        />
      </section>

    </Page>
  )
}