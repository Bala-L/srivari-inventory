import { Link } from 'react-router-dom';
import { Page } from '../components/Page';
import { FiChevronRight, FiZap } from 'react-icons/fi';

const rows = [
  { title: 'Production Planning', to: '/production-planning' },
  { title: 'Work Orders', to: '/work-orders' },
  { title: 'Production Scheduling', to: '/production-schedule' },
  { title: 'Material Requirements Planning (MRP)', to: '/mrp' },
];

export default function ProductionMenu() {
  return (
    <Page title="Production" intro="MRP, work orders and scheduling">
      <section className="panel p-0 overflow-hidden">
        <div className="divide-y divide-slate-100">
          {rows.map((row, idx) => (
            <Link
              key={row.title + idx}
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
