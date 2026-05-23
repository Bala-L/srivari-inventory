import {
  FiActivity,
  FiArchive,
  FiBox,
  FiClock,
  FiFileText,
  FiHome,
  FiLayers,
  FiList,
  FiMapPin,
  FiTool,
  FiTrendingUp,
  FiZap,
  FiBarChart2,
} from "react-icons/fi";
import { MdCategory } from "react-icons/md";
import { Warehouse, Package } from 'lucide-react';
import {
  HiOutlineClipboardDocumentCheck,
  HiOutlineSquares2X2,
  HiOutlineBolt
} from "react-icons/hi2";

export const cards = [
  {
    title: "Items",
    icon: <Package strokeWidth={1.5} className="text-[#4F6989] text-[22px]" />,
    to: "/items",
    body: "Item list, categories and BOM",
    tags: ["Item", "Add", "Master","+1"],
    color: "rgba(79, 105, 137, 0.08)",
  },
  {
    title: "Stocks",
    icon: <Warehouse strokeWidth={1.5} className="text-[#059669] text-[22px]" />,
    to: "/stock",
    body: "Stock levels and alerts",
    tags: ["Stock", "Levels", "Alerts","+1"],
    color: "rgba(5, 150, 105, 0.12)",
  },
  {
    title: "Warehouse",
    icon: <Warehouse strokeWidth={1.5} className="text-[#d97706] text-[22px]" />,
    to: "/warehouses",
    body: "Warehouses, mapping and counts",
    tags: ["Warehouse", "Add", "Location", "+1"],
    color: "rgba(217, 119, 6, 0.12)",
  },
  {
    title: "Production",
    icon: <HiOutlineBolt className="text-[#7c3aed] text-xl" />,
    to: "/production",
    body: "MRP, work orders and scheduling",
    tags: ["Production", "WO", "MRP","+1"],
    color: "rgba(124, 58, 237, 0.1)",
  },
  {
    title: "Reports",
    icon: <FiBarChart2 className="text-[#e11d48] text-xl" />,
    to: "/reports",
    body: "Valuation, accuracy and movement",
    tags: ["Inventory", "Stock", "Inventory", "+1"],
    color: "rgba(225, 29, 72, 0.1)",
  },
];