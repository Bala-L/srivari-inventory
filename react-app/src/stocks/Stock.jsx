import { Link } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';
import { Page } from '../components/Page';

const rows = [
  { title: 'Stock Levels', to: '/stock/level' },
  { title: 'Stock Adjustment', to: '/stock/adjustment' },
  { title: 'Stock Transfer', to: '/stock/transfer' },
  { title: 'Stock Alerts', to: '/stock-log' },
];

export default function Stock() {
  return (
    <Page title="Stock" intro="Stock levels, adjustments and alerts">
      <section className="panel p-0 overflow-hidden">
        <div className="divide-y divide-slate-100">
          {rows.map((row, idx) => (
            <Link
              key={row.title}
              to={row.to}
              className="flex items-center justify-between gap-4 px-6 py-5 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-5">
                <span className="w-12 h-12 rounded-[16px] bg-[#fde4ea] text-[#c14975] font-bold text-xl grid place-items-center">
                  {idx + 1}
                </span>
                <p className="text-base font-medium text-slate-900 leading-tight">{row.title}</p>
              </div>
              <FiChevronRight className="text-slate-300" size={20} />
            </Link>
          ))}
        </div>
      </section>
    </Page>
  );
}
