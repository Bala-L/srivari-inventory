import { Link } from 'react-router-dom'
import { Page } from '../components/Page'
import { FiChevronRight } from 'react-icons/fi'

export default function Reports() {
 const quickLinks = [
  { id: 1, title: 'Inventory Valuation Report', to: '/reports/valuation' },
  { id: 2, title: 'Stock Movement Report', to: '/reports/movement' },
  { id: 3, title: 'Inventory Accuracy Report', to: '/reports/accuracy' },
  { id: 4, title: 'Slow-Moving Items Report', to: '/reports/slow-moving' },
];

  return (
    <Page title="Reports" intro="Inventory and performance reports.">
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
