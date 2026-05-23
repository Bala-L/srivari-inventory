import { useEffect, useState } from 'react'
import { Page } from '../components/Page'
import { TextAreaField, TextField, SelectField } from '../components/FormFields'
import { StatusMessage } from '../components/StatusMessage'

// ✅ import service
import { getItems, createBOM } from '../services/ItemServices/BOMservices'

const initialState = {
  finishedProduct: '',
  component: '',
  quantity: '',
  unit: '',
  cost: '',
  version: '1',
  scrap: '',
  remarks: '',
  active: 'true',
}

export default function AddBOM() {
  const [form, setForm] = useState(initialState)
  const [items, setItems] = useState([])
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    try {
      const data = await getItems()
      setItems(data)
    } catch (error) {
      setItems([])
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

    if (!form.finishedProduct)
      nextErrors.finishedProduct = 'Please select Finished Product'

    if (!form.component)
      nextErrors.component = 'Please select Component'

    if (!form.quantity)
      nextErrors.quantity = 'Please enter Quantity'
    else if (Number(form.quantity) <= 0)
      nextErrors.quantity = 'Quantity must be greater than 0'

    if (!form.unit.trim())
      nextErrors.unit = 'Please enter Unit'

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus(null)
      return
    }

    try {
      const payload = {
        product: { id: Number(form.finishedProduct) },
        component: { id: Number(form.component) },
        quantityRequired: Number(form.quantity),
        unit: form.unit,
        componentCost: Number(form.cost || 0),
        version: Number(form.version || 1),
        active: form.active === 'true',
        scrapPercentage: Number(form.scrap || 0),
        remarks: form.remarks,
      }

      await createBOM(payload)

      setStatus({ type: 'success', message: 'BOM saved successfully' })

      setForm(initialState)
      setErrors({})
    } catch (error) {
      setStatus({
        type: 'error',
        message: error?.response?.data?.message || 'Failed to save BOM',
      })
    }
  }

  return (
    <Page title="BOM" intro="Define bill of materials for finished products.">
      <section className="panel">
        <div className="panel-header">
          <h2>BOM Form</h2>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <StatusMessage status={status} className="col-span-full" />

          <SelectField
            label="Finished Product *"
            name="finishedProduct"
            value={form.finishedProduct}
            onChange={handleChange}
            error={errors.finishedProduct}
            options={[
              { value: '', label: 'Select Product' },
              ...items.map((item) => ({
                value: item.id.toString(),
                label: item.name,
              })),
            ]}
          />

          <SelectField
            label="Component *"
            name="component"
            value={form.component}
            onChange={handleChange}
            error={errors.component}
            options={[
              { value: '', label: 'Select Component' },
              ...items.map((item) => ({
                value: item.id.toString(),
                label: item.name,
              })),
            ]}
          />

          <TextField label="Quantity *" name="quantity" type="number" value={form.quantity} onChange={handleChange} error={errors.quantity} />
          <TextField label="Unit *" name="unit" value={form.unit} onChange={handleChange} error={errors.unit} />
          <TextField label="Cost" name="cost" type="number" value={form.cost} onChange={handleChange} />
          <TextField label="Version" name="version" type="number" value={form.version} onChange={handleChange} />
          <TextField label="Scrap %" name="scrap" type="number" value={form.scrap} onChange={handleChange} />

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

          <TextAreaField label="Remarks" name="remarks"  className="col-span-full" value={form.remarks} onChange={handleChange} />

          <div className="actions">
            <button className="primary" type="submit">Save BOM</button>
          </div>

        </form>
      </section>
    </Page>
  )
}
