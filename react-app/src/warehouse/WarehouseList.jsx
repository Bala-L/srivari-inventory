import { useState, useEffect } from 'react'
import { Edit2, Trash2, Check, X } from 'lucide-react'
import { Page } from '../components/Page'
import { TextField, SelectField } from '../components/FormFields'
import { StatusMessage } from '../components/StatusMessage'

// ✅ SERVICE IMPORT
import {
  getWarehouses,
  deleteWarehouse,
  updateWarehouse
} from '../services/WarehouseServices/WarehouseListServices'

export default function WarehouseList() {

  const [rows, setRows] = useState([])
  const [editingRow, setEditingRow] = useState(null)
  const [deleteId, setDeleteId] = useState(null)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  // ================= FETCH =================
  const fetchWarehouses = async () => {
    try {
      const data = await getWarehouses()

      const formatted = data.map(w => ({
        id: w.id,
        name: w.name,
        city: w.city,
        capacity: w.capacity,
        utilizedCapacity: w.utilizedCapacity,
        manager: w.manager,
        type: w.type,
        status: w.active ? 'Active' : 'Inactive'
      }))

      setRows(formatted)

    } catch {
      setRows([])
    }
  }

  useEffect(() => {
    fetchWarehouses()
  }, [])

  // ================= DELETE =================
  const handleDelete = async () => {
    try {
      await deleteWarehouse(deleteId)

      setStatus({ type: 'success', message: 'Deleted successfully' })

      setDeleteId(null)
      fetchWarehouses()

    } catch {
      setStatus({ type: 'error', message: 'Already inactive' })
    }
  }

  // ================= EDIT =================
  const handleEditClick = (row) => {
    setEditingRow({ ...row })
    setErrors({})
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    setEditingRow(prev => ({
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

  // ================= UPDATE =================
  const handleSave = async (e) => {
    e.preventDefault()

    const nextErrors = {}

    if (!editingRow.name?.trim())
      nextErrors.name = "Name required"

    if (!editingRow.city?.trim())
      nextErrors.city = "City required"

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus(null)
      return
    }

    const original = rows.find(r => r.id === editingRow.id)

    if (original.status === 'Inactive' && editingRow.status === 'Inactive') {
      setStatus({ type: 'error', message: 'Already inactive' })
      return
    }

    try {
      await updateWarehouse(editingRow.id, {
        name: editingRow.name,
        city: editingRow.city,
        capacity: Number(editingRow.capacity),
        utilizedCapacity: Number(editingRow.utilizedCapacity),
        manager: editingRow.manager,
        type: editingRow.type,
        active: editingRow.status === 'Active'
      })

      setStatus({ type: 'success', message: 'Updated successfully' })

      setEditingRow(null)
      fetchWarehouses()

    } catch {
      setStatus({ type: 'error', message: 'Update failed' })
    }
  }

  return (
    <Page title="Warehouse List" intro="Manage warehouses">

      {/* ================= TABLE ================= */}
      <section className="panel">
        <StatusMessage status={status} className="mb-4" />
        <div className="panel-header">
          <p className="eyebrow">TABLE</p>
          <h2>Warehouses</h2>
        </div>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>City</th>
              <th>Capacity</th>
              <th>Manager</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>

                <td>{row.name}</td>
                <td>{row.city}</td>
                <td>{row.capacity}</td>
                <td>{row.manager}</td>

                <td className={
                  row.status === 'Active'
                    ? 'text-emerald-600 font-semibold'
                    : 'text-red-600 font-semibold'
                }>
                  {row.status}
                </td>

                <td>
                  <div className="flex gap-2">

                    <button onClick={() => handleEditClick(row)} className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg">
                      <Edit2 size={18} />
                    </button>

                    <button onClick={() => setDeleteId(row.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                      <Trash2 size={18} />
                    </button>

                  </div>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* ================= EDIT MODAL ================= */}
      {editingRow && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40">

          <div className="bg-white rounded-2xl p-6 w-[450px]">

            <form onSubmit={handleSave} className="space-y-4">
              <StatusMessage
                status={
                  Object.keys(errors).length > 0
                    ? { type: 'error', message: 'Please correct the highlighted fields' }
                    : null
                }
              />

              <TextField label="Name" name="name" value={editingRow.name} onChange={handleChange} error={errors.name} />
              <TextField label="City" name="city" value={editingRow.city} onChange={handleChange} error={errors.city} />
              <TextField label="Capacity" name="capacity" type="number" value={editingRow.capacity} onChange={handleChange} />
              <TextField label="Manager" name="manager" value={editingRow.manager} onChange={handleChange} />

              <SelectField label="Status" name="status" value={editingRow.status} onChange={handleChange}
                options={['Active','Inactive']} />

              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setEditingRow(null)} className="px-4 py-2 bg-gray-200 rounded-lg">
                  Cancel
                </button>

                <button className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg flex items-center gap-2">
                  <Check size={16} />
                  Save
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ================= DELETE ================= */}
      {deleteId && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40">

          <div className="bg-white p-6 rounded-2xl text-center w-[350px]">

            <h3 className="font-semibold mb-3">Delete Warehouse?</h3>

            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 bg-gray-200 py-2 rounded-lg">
                Cancel
              </button>

              <button onClick={handleDelete} className="flex-1 bg-red-500 text-white py-2 rounded-lg">
                Delete
              </button>
            </div>

          </div>
        </div>
      )}

    </Page>
  )
}
