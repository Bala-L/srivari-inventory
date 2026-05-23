import { Link, useLocation, useNavigate } from 'react-router-dom';
import React, { useMemo } from 'react';
import { cards } from '../data/cards.jsx';
import {
  FiHome,
  FiBox,
  FiArchive,
  FiZap,
  FiFileText,
  FiPlusSquare,
  FiLayers,
  FiClipboard,
  FiRefreshCw,
  FiShuffle,
  FiList,
  FiTrendingUp,
  FiActivity,
  FiClock,
  FiTool,
  FiMapPin,
} from 'react-icons/fi';
import { MdCategory } from 'react-icons/md';

const fallbackIcons = {

  'Items': { icon: <FiBox className="text-3xl text-[#5B7C99]" />, color: '#e5f0ff' },
  'Item List': { icon: <FiList className="text-3xl text-[#5B7C99]" />, color: '#e5f0ff' },
  'Add Item': { icon: <FiPlusSquare className="text-3xl text-[#22c55e]" />, color: '#e8fff0' },
  'Categories': { icon: <MdCategory className="text-3xl text-[#f59e0b]" />, color: '#fff7e6' },
  'BOM': { icon: <FiLayers className="text-3xl text-[#7c3aed]" />, color: '#f1e9ff' },
  'Inventory Count': { icon: <FiClipboard className="text-3xl text-[#2563eb]" />, color: '#e7efff' },
  'Stock': { icon: <FiArchive className="text-3xl text-[#4C708E]" />, color: '#e6fff2' },
  'Stock Adjustment': { icon: <FiRefreshCw className="text-3xl text-[#d63d85]" />, color: '#fde4ea' },
  'Stock Transfer': { icon: <FiShuffle className="text-3xl text-[#d63d85]" />, color: '#fde4ea' },
  'Stock Log': { icon: <FiList className="text-3xl text-[#4C708E]" />, color: '#e6fff2' },
  'Stock Levels': { icon: <FiTrendingUp className="text-3xl text-[#22c55e]" />, color: '#e8fff0' },
  'Warehouse': { icon: <FiHome className="text-3xl text-orange-500" />, color: '#fff7e6' },
  'Warehouse List': { icon: <FiList className="text-3xl text-orange-500" />, color: '#fff7e6' },
  'Add Warehouse': { icon: <FiPlusSquare className="text-3xl text-orange-500" />, color: '#fff7e6' },
  'Locations': { icon: <FiMapPin className="text-3xl text-[#2563eb]" />, color: '#e7efff' },
  'Production': { icon: <FiZap className="text-3xl text-[#7c3aed]" />, color: '#f1e9ff' },
  'Production Planning': { icon: <FiClock className="text-3xl text-[#7c3aed]" />, color: '#f1e9ff' },
  'Production Schedule': { icon: <FiActivity className="text-3xl text-[#0ea5e9]" />, color: '#e0f4ff' },
  'Work Orders': { icon: <FiTool className="text-3xl text-[#f97316]" />, color: '#fff4e5' },
  'MRP': { icon: <FiTrendingUp className="text-3xl text-[#d63d85]" />, color: '#fde4ea' },
  'Reports': { icon: <FiFileText className="text-3xl text-[#4f46e5]" />, color: '#e8e7ff' },
};

export function Page({ title, intro, children, className = "", icon, color }) {
  const navigate = useNavigate();
  const location = useLocation();

  const currentCard = useMemo(() => {
    return cards.find(c => c.to === location.pathname) || cards.find(c => c.title === title);
  }, [location.pathname, title]);

  const chosen = fallbackIcons[title] || {};
  const iconNode = icon || currentCard?.icon || chosen.icon;
  const bgColor = color || currentCard?.color || chosen.color || '#e8f0ff';

  return (
    <div className={`flex flex-col  ${className}`}>
      {title && (
        <header className="page-header">
          <div className="page-header-main">
            <button
              onClick={() => navigate(-1)}
              className="h-11 w-11 shrink-0 rounded-[18px] border border-slate-100 bg-white flex items-center justify-center shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] transition-colors hover:bg-slate-50 md:h-12 md:w-12"
              aria-label="Go back"
            >
              <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="w-5 h-5 text-slate-700">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
              </svg>
            </button>
            {iconNode && (
              <div
                className="h-12 w-12 shrink-0 rounded-[18px] flex items-center justify-center md:h-14 md:w-14"
                style={{ background: 'var(--page-icon-bg)' }}
              >
                {React.cloneElement(iconNode, {
                  className: 'text-2xl md:text-3xl',
                  style: { color: 'var(--page-icon-text)', ...(iconNode.props.style || {}) }
                })}
              </div>
            )}
            <div>
              <h1 className="page-title">{title}</h1>
              {intro && <p className="page-intro">{intro}</p>}
            </div>
          </div>
        </header>
      )}
      {children}
    </div>
  )
}

export function CardGrid({ children }) {
  return <div className="grid grid-cols-1 gap-4 md:grid-cols-3">{children}</div>
}

export function Card({ title, body, to }) {
  return (
    <Link
      className="block rounded-[18px] border border-slate-200 bg-white p-4 transition shadow-[0_16px_40px_rgba(47,74,112,0.08)] hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(47,74,112,0.12)] md:p-5"
      to={to}
    >
      <p className="mt-2 mb-1 font-bold text-slate-900">{title}</p>
      <p className="text-slate-500 mt-1">{body}</p>
    </Link>
  )
}
