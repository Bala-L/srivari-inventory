import { useState, useEffect } from 'react'
import { Page } from '../components/Page'
import { TextAreaField, TextField, SelectField } from '../components/FormFields'
import { StatusMessage } from '../components/StatusMessage'

// ✅ import service
import { getCategories, createCategory } from '../services/ItemServices/CategoriesService'

const initialState = {
  name: '',
  code: '',
  description: '',
  parent: '',
  active: 'true',
}

export default function AddCategory() {
  const [form, setForm] = useState(initialState)
  const [categories, setCategories] = useState([])
  const [errors, setErrors] = useState({})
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

    if (!form.name.trim())
      nextErrors.name = 'Please fill Category Name'

    if (!form.code.trim())
      nextErrors.code = 'Please fill Category Code'

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus(null)
      return
    }

    try {
      const payload = {
        name: form.name,
        code: form.code,
        description: form.description,
        active: form.active === 'true',
        parent:
          form.parent !== ''
            ? { id: Number(form.parent) }
            : null,
      }

      await createCategory(payload)

      setStatus({ type: 'success', message: 'Category saved successfully' })

      setForm(initialState)
      setErrors({})

      fetchCategories()
    } catch (error) {
      setStatus({
        type: 'error',
        message: error?.response?.data?.message || 'Failed to save category',
      })
    }
  }

  return (
    <Page title="Categories" intro="Organize items with structured categories.">
      <section className="panel">
        <div className="panel-header">
          <h2>Category Details</h2>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <StatusMessage status={status} className="col-span-full" />

          <TextField
            label="Category Name *"
            name="name"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />

          <TextField
            label="Category Code *"
            name="code"
            value={form.code}
            onChange={handleChange}
            error={errors.code}
          />

          <SelectField
            label="Parent Category"
            name="parent"
            value={form.parent}
            onChange={handleChange}
            options={[
              { value: '', label: '-- None --' },
              ...categories.map((cat) => ({
                value: String(cat.id ?? cat.categoryId ?? ''),
                label: cat.name ?? cat.categoryName ?? cat.code ?? 'Unnamed Category',
              })),
            ]}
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

          <TextAreaField
            label="Description"
            name="description"
            value={form.description}
            onChange={handleChange}
            className="col-span-full"
            error={errors.description}
          />

          <div className="actions">
            <button className="primary" type="submit">
            Save Category
          </button>
          </div>
        </form>
      </section>
    </Page>
  )
}
