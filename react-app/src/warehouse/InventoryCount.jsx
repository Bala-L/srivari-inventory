import { useEffect, useState } from 'react'
import DataTable from '../components/DataTable'
import { SelectField, TextAreaField, TextField } from '../components/FormFields'
import { Page } from '../components/Page'
import { StatusMessage } from '../components/StatusMessage'

// ✅ SERVICE IMPORT
import {
  getItems,
  getWarehouses,
  getInventoryCounts,
  createInventoryCount
} from '../services/WarehouseServices/InventoryService'

export default function InventoryCount() {

  const [form, setForm] = useState({
    itemId: '',
    warehouseId: '',
    systemQty: '',
    countedQty: '',
    difference: '',
    reason: '',
    batchNumber: '',
    countedBy: '',
    approvedBy: '',
    adjustmentApplied: 'false',
    remarks: '',
  })

  const [errors, setErrors] = useState({})
  const [items, setItems] = useState([])
  const [warehouses, setWarehouses] = useState([])
  const [records, setRecords] = useState([])
  const [status, setStatus] = useState(null)

  useEffect(() => {
    fetchAll()
  }, [])

  // ================= FETCH =================
  const fetchAll = async () => {
    try {
      const [i, w, r] = await Promise.all([
        getItems(),
        getWarehouses(),
        getInventoryCounts()
      ])

      setItems(i)
      setWarehouses(w)
      setRecords(r)

    } catch {
      setItems([])
      setWarehouses([])
      setRecords([])
    }
  }

  // AUTO SYSTEM QTY
  useEffect(() => {
    if (form.itemId) {
      const selected = items.find(i => i.id == form.itemId)
      if (selected) {
        setForm(prev => ({
          ...prev,
          systemQty: selected.quantity || 0
        }))
      }
    }
  }, [form.itemId, items])

  // AUTO DIFFERENCE
  useEffect(() => {
    const diff =
      (Number(form.countedQty) || 0) -
      (Number(form.systemQty) || 0)

    setForm(prev => ({ ...prev, difference: diff }))
  }, [form.countedQty, form.systemQty])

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

    if (!form.itemId) newErrors.itemId = "Item required"
    if (!form.warehouseId) newErrors.warehouseId = "Warehouse required"
    if (!form.countedQty) newErrors.countedQty = "Enter quantity"
    if (!form.countedBy.trim()) newErrors.countedBy = "Counted By required"

    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      setStatus(null)
      return
    }

    try {
      await createInventoryCount({
        item: { id: Number(form.itemId) },
        warehouse: { id: Number(form.warehouseId) },
        countedQty: Number(form.countedQty),
        reason: form.reason,
        batchNumber: form.batchNumber,
        countedBy: form.countedBy,
        approvedBy: form.approvedBy,
        adjustmentApplied: form.adjustmentApplied === 'true',
        remarks: form.remarks
      })

      setStatus({ type: 'success', message: 'Inventory count created' })

      setForm({
        itemId: '',
        warehouseId: '',
        systemQty: '',
        countedQty: '',
        difference: '',
        reason: '',
        batchNumber: '',
        countedBy: '',
        approvedBy: '',
        adjustmentApplied: 'false',
        remarks: '',
      })

      setErrors({})
      fetchAll()

    } catch (err) {
      setStatus({ type: 'error', message: err?.response?.data?.message || 'Failed' })
    }
  }

  return (
    <Page title="Inventory Count" intro="Full backend integration">

      {/* ================= FORM ================= */}
      <section className="panel">
        <div className="panel-header">
          <h2>Inventory Count Entry</h2>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <StatusMessage status={status} className="col-span-full" />

          <SelectField label="Item *" name="itemId" value={form.itemId} onChange={handleChange} error={errors.itemId}
            options={[{ value: '', label: 'Select Item' }, ...items.map(i => ({ value: i.id, label: i.name }))]} />

          <SelectField label="Warehouse *" name="warehouseId" value={form.warehouseId} onChange={handleChange} error={errors.warehouseId}
            options={[{ value: '', label: 'Select Warehouse' }, ...warehouses.map(w => ({ value: w.id, label: w.name }))]} />

          <TextField label="System Qty" name="systemQty" value={form.systemQty} readOnly />

          <TextField label="Counted Qty *" name="countedQty" type="number" value={form.countedQty} onChange={handleChange} error={errors.countedQty} />

          <TextField label="Difference" name="difference" value={form.difference} readOnly />

          <TextField label="Reason" name="reason" value={form.reason} onChange={handleChange} />
          <TextField label="Batch No" name="batchNumber" value={form.batchNumber} onChange={handleChange} />

          <TextField label="Counted By *" name="countedBy" value={form.countedBy} onChange={handleChange} error={errors.countedBy} />
          <TextField label="Approved By" name="approvedBy" value={form.approvedBy} onChange={handleChange} />

          <SelectField label="Adjustment" name="adjustmentApplied" value={form.adjustmentApplied} onChange={handleChange}
            options={[{ value: 'false', label: 'No' }, { value: 'true', label: 'Yes' }]} />

          <TextAreaField label="Remarks" name="remarks" value={form.remarks} onChange={handleChange} />

          {/* ✅ FIXED BUTTON */}
          <div className="col-span-full flex justify-end mt-6">
            <button className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl">
              Save Inventory Count
            </button>
          </div>

        </form>
      </section>

      {/* ================= TABLE ================= */}
      <section className="panel mt-10">
        <h2>Records</h2>

        <DataTable
          columns={['ID', 'Item', 'Warehouse', 'System', 'Counted', 'Diff', 'Status']}
          rows={records.map(r => ({
            ID: r.id,
            Item: r.item?.name,
            Warehouse: r.warehouse?.name,
            System: r.systemQty,
            Counted: r.countedQty,
            Diff: r.difference,
            Status: r.status
          }))}
        />
      </section>

    </Page>
  )
}
