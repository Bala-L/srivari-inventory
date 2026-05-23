import { Page } from '../components/Page'
import { Link } from 'react-router-dom'
import { FiChevronRight } from 'react-icons/fi'

const rows = [
  { id: 1, title: 'Add New Warehouse', to: '/warehouses/add' },
  { id: 2, title: 'Warehouse List', to: '/warehouses/list' },
  { id: 3, title: 'Location Mapping', to: '/locations' },
  { id: 4, title: 'Inventory Counts', to: '/inventory-count' },
]

const WarehouseMenu = () => {
  return (
    <Page title="Warehouse" intro="Warehouses, mapping and counts">
      <section className="panel p-0 overflow-hidden">
        <div className="divide-y divide-slate-100">
          {rows.map((row) => (
            <Link
              key={row.id}
              to={row.to}
              className="flex items-center justify-between gap-4 px-6 py-5 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-5">
                <span className="w-12 h-12 rounded-[16px] bg-[#fde4ea] text-[#c14975] font-bold text-xl grid place-items-center">
                  {row.id}
                </span>
                <p className="text-base font-medium text-slate-900 leading-tight">{row.title}</p>
              </div>
              <FiChevronRight className="text-slate-300" size={20} />
            </Link>
          ))}
        </div>
      </section>
    </Page>
  )
}

export default WarehouseMenu
