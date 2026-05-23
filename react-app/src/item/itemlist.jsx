import { useEffect, useState } from 'react'
import { Edit2, Trash2, Check, X } from 'lucide-react'
import DataTable from '../components/DataTable'
import { Page } from '../components/Page'
import { TextField, SelectField } from '../components/FormFields'
import { StatusMessage } from '../components/StatusMessage'

// ✅ SERVICE
import {
  getItems,
  updateItem,
  deleteItem
} from '../services/ItemServices/itemlistServices'

const columns = ['Name', 'SKU', 'Category', 'Price', 'Status', 'Actions']

export default function ItemList() {

  const [rows, setRows] = useState([])
  const [editingRow, setEditingRow] = useState(null)
  const [errors, setErrors] = useState({})
  const [deletingRowId, setDeletingRowId] = useState(null)
  const [status, setStatus] = useState(null)

  // ================= FETCH =================
  const fetchItems = async () => {
    try {
      const data = await getItems()

      const formatted = data.map((item) => ({
        id: item.id,
        Name: item.name,
        SKU: item.sku,
        Category: item.category?.name || '',
        Price: `$${item.price}`,
        Status: item.active ? 'Active' : 'Inactive'
      }))

      setRows(formatted)

    } catch {
      setRows([])
    }
  }

  useEffect(() => {
    fetchItems()
  }, [])

  // ================= EDIT =================
  const handleEditClick = (row) => {
    setEditingRow({
      ...row,
      Price: row.Price.replace('$', '')
    })
    setErrors({})
  }

  const handleEditChange = (e) => {
    const { name, value } = e.target
    setEditingRow(prev => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  // ================= SAVE =================
  const handleSave = async (e) => {
    e.preventDefault()

    const nextErrors = {}

    if (!editingRow.Name?.trim()) nextErrors.Name = 'Name required'
    if (!editingRow.SKU?.trim()) nextErrors.SKU = 'SKU required'
    if (!editingRow.Price) nextErrors.Price = 'Price required'
    else if (Number(editingRow.Price) < 0) nextErrors.Price = 'Price cannot be negative'

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus(null)
      return
    }

    try {
      await updateItem(editingRow.id, {
        name: editingRow.Name,
        sku: editingRow.SKU,
        price: Number(editingRow.Price),
        active: editingRow.Status === 'Active'
      })

      setStatus({ type: 'success', message: 'Item updated successfully' })
      setEditingRow(null)
      fetchItems()

    } catch {
      setStatus({ type: 'error', message: 'Update failed' })
    }
  }

  // ================= DELETE =================
  const confirmDelete = async () => {
    try {
      await deleteItem(deletingRowId)
      setStatus({ type: 'success', message: 'Deleted successfully' })
      fetchItems()
    } catch {
      setStatus({ type: 'error', message: 'Delete failed' })
    } finally {
      setDeletingRowId(null)
    }
  }

  const enhancedRows = rows.map((row) => ({
    ...row,
    Actions: (
      <div className="flex gap-2">
        <button onClick={() => setEditingRow(row)}>
          <Edit2 size={18} />
        </button>
        <button onClick={() => setDeletingRowId(row.id)}>
          <Trash2 size={18} />
        </button>
      </div>
    )
  }))

 return (
  <Page title="Item List" intro="Quick view of items">

    {/* ================= CARD ================= */}
    <section className="panel">
      <StatusMessage status={status} className="mb-4" />

      {/* HEADER */}
      <div className="panel-header">
        <p className="eyebrow">TABLE</p>
        <h2>Items</h2>
      </div>

      {/* TABLE */}
      <table className="w-full">

        <thead>
          <tr className="text-left text-gray-500 border-b">
            <th className="py-3">Name</th>
            <th>SKU</th>
            <th>Category</th>
            <th>Price</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b hover:bg-gray-50">

              <td className="py-3 font-medium">{row.Name}</td>
              <td>{row.SKU}</td>
              <td>{row.Category}</td>
              <td>{row.Price}</td>

              {/* STATUS */}
              <td>
                <span
                  className={`font-semibold ${
                    row.Status === 'Active'
                      ? 'text-emerald-600'
                      : 'text-red-600'
                  }`}
                >
                  {row.Status}
                </span>
              </td>

              {/* ACTIONS */}
              <td>
                <div className="flex gap-2">

                  <button
                    onClick={() => handleEditClick(row)}
                    className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg"
                  >
                    <Edit2 size={18} />
                  </button>

                  <button
                    onClick={() => setDeletingRowId(row.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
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
      <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">

        <div className="bg-white rounded-[28px] shadow-2xl w-full max-w-lg">

          <div className="flex justify-between px-8 py-5 border-b">
            <h3 className="text-xl font-bold">Edit Item</h3>

            <button onClick={() => setEditingRow(null)}>
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSave} className="p-8 space-y-5">
            <StatusMessage
              status={
                Object.keys(errors).length > 0
                  ? { type: 'error', message: 'Please correct the highlighted fields' }
                  : null
              }
            />

            <TextField label="Name" name="Name" value={editingRow.Name} onChange={handleEditChange} error={errors.Name} />
            <TextField label="SKU" name="SKU" value={editingRow.SKU} onChange={handleEditChange} error={errors.SKU} />
            <TextField label="Price" name="Price" value={editingRow.Price} onChange={handleEditChange} error={errors.Price} />

            <SelectField
              label="Status"
              name="Status"
              value={editingRow.Status}
              onChange={handleEditChange}
              options={['Active', 'Inactive']}
            />

            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={() => setEditingRow(null)}
                className="px-6 py-2 bg-gray-200 rounded-lg"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg"
              >
                Save
              </button>
            </div>

          </form>
        </div>
      </div>
    )}

    {/* ================= DELETE MODAL ================= */}
    {deletingRowId && (
      <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">

        <div className="bg-white p-6 rounded-2xl shadow-xl text-center w-full max-w-sm">

          <Trash2 size={40} className="mx-auto text-red-500 mb-4" />

          <h3 className="text-lg font-bold mb-2">Delete Item?</h3>
          <p className="text-gray-500 mb-6">This action cannot be undone</p>

          <div className="flex gap-3">
            <button
              onClick={() => setDeletingRowId(null)}
              className="w-full py-2 bg-gray-200 rounded-lg"
            >
              Cancel
            </button>

            <button
              onClick={confirmDelete}
              className="w-full py-2 bg-red-500 text-white rounded-lg"
            >
              Delete
            </button>
          </div>

        </div>
      </div>
    )}

  </Page>
)
}
