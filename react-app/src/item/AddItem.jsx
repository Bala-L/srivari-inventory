import { useState, useEffect } from 'react'
import { Page } from '../components/Page'
import { TextAreaField, TextField, SelectField } from '../components/FormFields'
import { StatusMessage } from '../components/StatusMessage'

import { getCategories, createItem } from '../services/ItemServices/additemsservices'

const initialState = {
  name: '',
  sku: '',
  price: '',
  costPrice: '',
  quantity: '',
  reorderLevel: '',
  description: '',
  brand: '',
  unit: '',
  active: 'true',
  discontinued: 'false',
  category: '',
}

export default function AddItems() {
  const [form, setForm] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [categories, setCategories] = useState([])
  const [status, setStatus] = useState(null)

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const data = await getCategories()
      setCategories(data)
    } catch (error) {
      setCategories([])
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const nextErrors = {}

    if (!form.name.trim()) nextErrors.name = 'Please fill Item Name'
    if (!form.sku.trim()) nextErrors.sku = 'Please fill SKU'
    if (!form.category) nextErrors.category = 'Please select Category'

    if (form.price && Number(form.price) < 0)
      nextErrors.price = 'Price cannot be negative'

    if (form.costPrice && Number(form.costPrice) < 0)
      nextErrors.costPrice = 'Cost cannot be negative'

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus(null)
      return
    }

    try {
      const payload = {
        ...form,
        price: Number(form.price),
        costPrice: Number(form.costPrice),
        quantity: Number(form.quantity),
        reorderLevel: Number(form.reorderLevel),
        active: form.active === 'true',
        discontinued: form.discontinued === 'true',
        category: { id: Number(form.category) },
      }

      await createItem(payload)

      setStatus({ type: 'success', message: 'Item saved successfully' })

      setForm(initialState)
      setErrors({})
    } catch (error) {
      setStatus({
        type: 'error',
        message: error?.response?.data?.message || 'Failed to save item',
      })
    }
  }

  return (
    <Page title="Add Item" intro="Create a new item with full catalog details.">
      <section className="panel">
        <div className="panel-header">
          <h2>Item Details</h2>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <StatusMessage status={status} className="col-span-full" />
          <TextField label="Item Name *" name="name" value={form.name} onChange={handleChange} error={errors.name} />
          <TextField label="SKU *" name="sku" value={form.sku} onChange={handleChange} error={errors.sku} />
          <TextField label="Price" name="price" type="number" value={form.price} onChange={handleChange} error={errors.price} />
          <TextField label="Cost Price" name="costPrice" type="number" value={form.costPrice} onChange={handleChange} error={errors.costPrice} />
          <TextField label="Quantity" name="quantity" type="number" value={form.quantity} onChange={handleChange} />
          <TextField label="Reorder Level" name="reorderLevel" type="number" value={form.reorderLevel} onChange={handleChange} />

          <SelectField
            label="Category *"
            name="category"
            value={form.category}
            onChange={handleChange}
            error={errors.category}
            options={[
              { value: '', label: '-- Select Category --' },
              ...categories.map((c) => ({
                value: String(c.id ?? c.categoryId ?? ''),
                label: c.name ?? c.categoryName ?? c.code ?? 'Unnamed Category',
              })),
            ]}
          />

          <TextAreaField label="Description" name="description" className="col-span-full" value={form.description} onChange={handleChange} />

          <div className="actions">
            <button className="primary" type="submit">Save Item</button>
          </div>

        </form>
      </section>
    </Page>
  )
}
