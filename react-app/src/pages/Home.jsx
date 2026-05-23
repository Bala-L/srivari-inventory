import { Page } from "../components/Page";
import { Link } from "react-router-dom";
import { cards } from "../data/cards.jsx";

export default function Home() {
  return (
    <Page >
      <div
        className="rounded-[25px] p-0 text-white relative overflow-hidden flex items-center min-h-[160px] shadow-sm"
        style={{
          background: `linear-gradient(to right, #ed529a, #ca43b1, #b538dc)`
        }}
      >
        {/* Decorative background circles exactly as in the image */}
        <div className="absolute -left-[5%] -top-[30%] w-[350px] h-[350px] rounded-full" style={{ backgroundColor: 'rgba(255, 255, 255, 0.08)' }} />
        <div className="absolute -right-[5%] -top-[10%] w-[250px] h-[250px] rounded-full" style={{ backgroundColor: 'rgba(255, 255, 255, 0.08)' }} />

        <div className="relative z-10 w-full pl-2">
          <p className="uppercase tracking-[2px] text-[10px] text-white m-0 font-bold opacity-90">
            MODULE
          </p>
          <h1 className="text-[32px] font-black mt-0.5 leading-tight tracking-tight text-white drop-shadow-sm">
            Inventory Management
          </h1>
          <p className="mt-0.5 text-white text-[14px] font-medium max-w-2xl opacity-90">
            Advanced inventory, MRP and warehouse ops
          </p>
          <div className="flex gap-2.5 mt-4">
            <span className="inline-flex items-center rounded-full bg-white/20 text-white font-bold text-[11px] px-3.5 py-1 border border-white/30 backdrop-blur-sm">
              5 sections
            </span>
            <span className="inline-flex items-center rounded-full bg-white/20 text-white font-bold text-[11px] px-3.5 py-1 border border-white/30 backdrop-blur-sm">
              20 features
            </span>
          </div>
        </div>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
        {cards.map((card) => {
          const getTagColors = (title, tag) => {
            if (tag.startsWith("+") || tag === "+1") {
              return "bg-transparent text-slate-400";
            }
            switch (title) {
              case "Items": return "bg-[#e5f0ff] text-[#3b6284]";
              case "Stocks": return "bg-[#e6fff2] text-[#059669]";
              case "Warehouse": return "bg-[#fff7e6] text-[#ea580c]";
              case "Production": return "bg-[#f1e9ff] text-[#7c3aed]";
              case "Reports": return "bg-[#ffeef2] text-[#e11d48]";
              default: return "bg-slate-100 text-slate-500";
            }
          };

          const getBorderColor = (title) => {
            switch (title) {
              case "Items": return "#3b6284";
              case "Stocks": return "#059669";
              case "Warehouse": return "#ea580c";
              case "Production": return "#7c3aed";
              case "Reports": return "#e11d48";
              default: return "#94a3b8";
            }
          };

          return (
            <Link
              className="group block p-[5px] rounded-[20px] bg-white transition-all shadow-[0_4px_16px_rgba(47,74,112,0.04)] hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(47,74,112,0.12)] relative flex flex-col h-auto border border-slate-50/50 overflow-hidden"
              key={card.to}
              to={card.to}
            >
              <div
                className="absolute top-0 inset-x-0 h-[4px] opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: getBorderColor(card.title) }}
              />

              <div className="flex justify-between items-start mt-2 mx-1">
                <div
                  className="w-[48px] h-[48px] rounded-[14px] flex items-center justify-center text-[22px]"
                  style={{ background: card.color }}
                >
                  {card.icon}
                </div>

                <div className="text-slate-300 transition-colors group-hover:text-slate-400 mt-1 mr-1">
                  <svg fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" className="w-[18px] h-[18px]">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

              <div className="mt-3 mb-3">
                <p className="font-bold text-[17px] text-slate-800 tracking-[-0.2px] transition-colors group-hover:text-[var(--card-hover-title-color)]">{card.title}</p>
                <p className="text-[#8e98a8] text-[13px] mt-[6px] font-normal tracking-[0.1px]">{card.body}</p>
              </div>

              <div className="flex overflow-x-auto gap-2 pb-1 mt-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {card.tags.map((t, i) => (
                  <span
                    key={t + i}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap tracking-[0.2px] ${getTagColors(card.title, t)}`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          );
        })}
      </div>
    </Page>
  );
}
