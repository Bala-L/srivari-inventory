import { Link } from 'react-router-dom'
import { Page } from '../components/Page'
import { FiChevronRight } from 'react-icons/fi'

export default function Items() {
  const quickLinks = [
    { id: 1, title: 'Add New Item', to: '/items/add' },
    { id: 2, title: 'Item List', to: '/itemlist' },
    { id: 3, title: 'Item Categories', to: '/categories' },
    { id: 4, title: 'Bill of Materials (BOM)', to: '/bom' },
  ]

  return (
    <Page
      title="Items"
      intro="Item list, categories and BOM"
    >
      <section className="panel p-0 overflow-hidden">
        <div className="divide-y divide-slate-100">
          {quickLinks.map((link) => (
            <Link
              key={link.id}
              to={link.to}
              className="flex items-center justify-between gap-4 px-6 py-5 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-5">
                <span className="w-12 h-12 rounded-[16px] bg-[#fde4ea] text-[#c14975] font-bold text-xl grid place-items-center">
                  {link.id}
                </span>
                <p className="text-base font-medium text-slate-900 leading-tight">{link.title}</p>
              </div>
              <FiChevronRight className="text-slate-300" size={20} />
            </Link>
          ))}
        </div>
      </section>
    </Page>
  )
}
