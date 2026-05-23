import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Items from './item/Items'
import Categories from './item/Categories'
import Warehouses from './warehouse/Warehouses'
import WarehouseList from './warehouse/WarehouseList'
import AddWarehouse from './warehouse/AddWarehouse'
import Locations from './warehouse/Locations'
import Stock from './stocks/Stock'
import StockDashboard from './stocks/stocklevel'
import StockAdjustment from './stocks/StockAdjustment'
import StockTransfer from './stocks/StockTransfer'
import StockLog from './stocks/StockLog'
import InventoryCount from './warehouse/InventoryCount'
import BOM from './item/BOM'
import WorkOrders from './productions/WorkOrders'
import ProductionPlanning from './productions/ProductionPlanning'
import ProductionMenu from './productions/ProductionMenu'
import ProductionSchedule from './productions/ProductionSchedule'
import MRP from './productions/MRP'

import Reports from './reports/Reports'
import ValuationReport from './reports/ValuationReport'
import StockMovementReport from "./reports/StockMovementReport";
import AccuracyReport from "./reports/AccuracyReport";
import SlowMovingReport from "./reports/SlowMovingReport";
import AddItem from './item/AddItem'
import ItemList from './item/itemlist'

// import InventoryValuation from './pages/InventoryValuation'
import './App.css'

function App() {
  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/items" element={<Items />} />
          <Route path="/itemlist" element={<ItemList />} />
          <Route path="/items/add" element={<AddItem />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/warehouses" element={<Warehouses />} />
          <Route path="/warehouses/list" element={<WarehouseList />} />
          <Route path="/warehouses/add" element={<AddWarehouse />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/stock" element={<Stock />} />
          <Route path="/stock/level" element={<StockDashboard />} />
          <Route path="/stock/adjustment" element={<StockAdjustment />} />
          <Route path="/stock/transfer" element={<StockTransfer />} />
          <Route path="/stock-log" element={<StockLog />} />
          <Route path="/inventory-count" element={<InventoryCount />} />
          <Route path="/bom" element={<BOM />} />
          <Route path="/work-orders" element={<WorkOrders />} />
          <Route path="/production" element={<ProductionMenu />} />
          <Route path="/production-planning" element={<ProductionPlanning />} />
          <Route path="/production-schedule" element={<ProductionSchedule />} />
          <Route path="/mrp" element={<MRP />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/reports/valuation" element={<ValuationReport />} />
          <Route path="/reports/movement" element={<StockMovementReport />} />
          <Route path="/reports/accuracy" element={<AccuracyReport />} />
          <Route path="/reports/slow-moving" element={<SlowMovingReport />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </>
  )
}

export default App
