import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { FiSearch, FiBox, FiArchive, FiHome, FiZap, FiFileText, FiRefreshCw, FiMapPin, FiClipboard, FiShuffle, FiList } from "react-icons/fi";
import { IoNotificationsOutline, IoChatbubbleOutline } from "react-icons/io5";
import { Warehouse } from 'lucide-react';
export default function Layout({ children }) {
  const [isInventoryOpen, setIsInventoryOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const inventoryLinks = [
    { to: '/items', label: 'Items', icon: <FiBox className="w-5 h-5" /> },
    { to: '/stock', label: 'Stocks', icon: <Warehouse className="w-5 h-5" /> },
    { to: '/warehouses', label: 'Warehouse', icon: <Warehouse className="w-5 h-5" /> },
    { to: '/production', label: 'Production', icon: <FiZap className="w-5 h-5" /> },
    { to: '/reports', label: 'Reports', icon: <FiFileText className="w-5 h-5" /> },
  ];

  return (
    <div className="desktop-shell">
      <aside className="desktop-sidebar rounded-[20px] bg-gradient-to-b from-[#f9fbff] to-[#f1f6ff] border border-slate-200 px-[12px] pt-[12px] pb-[8px] flex flex-col gap-4 shadow-[inset_-1px_0_0_rgba(255,255,255,0.5)] overflow-y-auto mx-4 mt-4 md:mx-0 md:mt-0">

        <nav className="space-y-2">
          {/* Inventory Management Dropdown */}
          <div>
            <button
              onClick={() => {
                setIsInventoryOpen(!isInventoryOpen);
                navigate('/');
              }}
              className="w-full flex items-center justify-between py-3 px-4 rounded-xl font-medium bg-[rgb(252,231,243)] text-[rgba(219,39,119)]"
            >
              <div className="flex items-center gap-3 min-w-0 pr-2">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100/80 text-slate-500 shrink-0">
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                  </svg>
                </div>
                <span className="truncate">Inventory Management</span>
              </div>
              <svg
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                className={`w-4 h-4 shrink-0 transition-transform duration-200 ${isInventoryOpen ? 'rotate-180' : ''}`}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>

            {isInventoryOpen && (
              <div className="mt-2 ml-6 pl-4 border-l-[1.5px] border-pink-300 space-y-1">
                {inventoryLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      [
                        'relative flex items-center w-full',
                        'py-2 px-3',
                        'text-[0.8rem] font-medium',
                        'transition-colors duration-150',
                        isActive
                          ? 'bg-[rgb(252,231,243)] text-[rgba(219,39,119)] rounded-lg'
                          : 'text-slate-500 hover:bg-[rgb(252,231,243)] hover:text-[rgba(219,39,119)] rounded-lg'
                      ].join(' ')
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100/80 text-slate-500 [&>svg]:w-4 [&>svg]:h-4">
                            {link.icon}
                          </div>
                          <span className="truncate">{link.label}</span>
                        </div>

                        {isActive && (
                          <div className="absolute right-3 w-2 h-2 rounded-full bg-[rgba(219,39,119)] shrink-0"></div>
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="mt-auto flex items-center gap-3 bg-white rounded-[18px] py-3 pr-6 pl-3 w-full shadow-[0_2px_16px_rgba(100,130,180,0.10)]">
          <div className="w-[54px] h-[54px] rounded-full bg-gradient-to-br from-[#e8f0f9] from-60% to-[#d0e2f5] flex items-end justify-center shrink-0 overflow-hidden">
            <svg width="46" height="50" viewBox="0 0 46 50" fill="none" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="23" cy="16" rx="11" ry="12" fill="#d4a574" />
              <ellipse cx="23" cy="7" rx="11" ry="6" fill="#1a1a1a" />
              <ellipse cx="12" cy="17" rx="2" ry="2.5" fill="#c49060" />
              <ellipse cx="34" cy="17" rx="2" ry="2.5" fill="#c49060" />
              <rect x="19" y="26" width="8" height="7" fill="#d4a574" />
              <path d="M0 60 L0 38 Q5 32 18 30 L23 36 L17 60Z" fill="#2c3e6b" />
              <path d="M46 60 L46 38 Q41 32 28 30 L23 36 L29 60Z" fill="#2c3e6b" />
              <path d="M18 30 L23 36 L28 30 L26 30 L23 50 L20 30Z" fill="#f0f0f0" />
              <path d="M23 36 L21 42 L23 44 L25 42Z" fill="#c0392b" />
              <path d="M21 42 L23 50 L25 42 L23 44Z" fill="#c0392b" />
            </svg>
          </div>
          <div className="flex flex-col gap-[1px]">
            <span className="text-[15px] font-bold text-[#1c2b3a] tracking-[-0.1px]">Vignesh</span>
            <span className="text-[13px] font-normal text-[#9dafc8]">Technical</span>
          </div>
        </div>
      </aside>
      <main className="desktop-main">
        <div className="desktop-topbar">
          <div className="font-bold text-[24px] text-[#1E3448] tracking-tight md:text-[28px]">
            Hello, Vignesh! <span className="inline-block animate-bounce-slow">👋</span>
          </div>
          <div className="flex w-full items-center gap-3 md:w-auto md:gap-4">
            <div className="relative flex-1 md:flex-none">
              <input
                placeholder="Search Anything..."
                type="text"
                className="desktop-search h-12 rounded-2xl bg-white pl-6 pr-14 text-[15px] placeholder-slate-400 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border-none focus:outline-none focus:ring-2 focus:ring-[#4C708E]/20"
              />
              <button className="absolute right-1.5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-xl bg-[#1E3448] flex items-center justify-center hover:bg-[#2c4a63] transition-colors shadow-lg">
                <FiSearch size={26} color="white" />
              </button>
            </div>

            <button className="h-12 w-12 shrink-0 rounded-2xl bg-white flex items-center justify-center hover:bg-slate-50 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all relative group">
              <IoNotificationsOutline size={22} className="text-[#4C708E] group-hover:scale-110 transition-transform" />
              <span className="absolute top-3 right-3.5 w-2.5 h-2.5 bg-[#FF4B4B] rounded-full border-2 border-white" />
            </button>

            <button className="h-12 w-12 shrink-0 rounded-2xl bg-white flex items-center justify-center hover:bg-slate-50 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all group">
              <IoChatbubbleOutline size={20} className="text-[#4C708E] group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>
        {children}
      </main>
    </div>
  )
}
