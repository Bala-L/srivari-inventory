import { useEffect, useState, useRef } from "react"
import { Page } from "../components/Page"
import { StatusMessage } from "../components/StatusMessage"
import jsPDF from "jspdf"
import html2canvas from "html2canvas"

// ✅ SERVICE IMPORT
import { getValuationReport } from "../services/ReportsServices/ValuationReportService"

export default function ValuationReport() {

  const [data, setData] = useState([])
  const [status, setStatus] = useState(null)
  const reportRef = useRef()

  useEffect(() => {
    fetchData()
  }, [])

  // ================= FETCH =================
  const fetchData = async () => {
    try {
      const res = await getValuationReport()
      setData(res)
    } catch (err) {
      setData([])
    }
  }

  // ================= TOTAL =================
  const total = data.reduce((sum, item) => sum + (item.totalValue || 0), 0)

  // ================= FORMAT =================
  const formatCurrency = (val) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR"
    }).format(val || 0)

  // ================= PDF =================
  const downloadPDF = async () => {
    try {
      const element = reportRef.current

      const canvas = await html2canvas(element, { scale: 2 }) // 🔥 high quality
      const imgData = canvas.toDataURL("image/png")

      const pdf = new jsPDF("p", "mm", "a4")

      const imgWidth = 210
      const imgHeight = (canvas.height * imgWidth) / canvas.width

      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight)
      pdf.save("Inventory_Valuation_Report.pdf")
      setStatus({ type: "success", message: "PDF downloaded successfully" })

    } catch (err) {
      setStatus({ type: "error", message: "PDF generation failed" })
    }
  }

  return (
    <Page
      title="Inventory Valuation Report"
      intro="Total value of all inventory items"
    >
      <StatusMessage status={status} className="mb-4" />

      {/* 🔘 DOWNLOAD BUTTON */}
      <div className="mb-4 text-right">
        <button
          onClick={downloadPDF}
          className="px-5 py-2.5 rounded-lg text-white font-semibold 
                     bg-gradient-to-r from-pink-500 to-purple-600 
                     hover:from-pink-600 hover:to-purple-700 
                     transition duration-200 shadow-md"
        >
          Download PDF
        </button>
      </div>

      {/* 📄 REPORT */}
      <div ref={reportRef} className="panel p-6 overflow-x-auto">

        <table className="w-full text-left border">

          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Item</th>
              <th className="p-3">Quantity</th>
              <th className="p-3">Price</th>
              <th className="p-3">Total Value</th>
            </tr>
          </thead>

          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center p-4 text-gray-500">
                  No data available
                </td>
              </tr>
            ) : (
              data.map((item, index) => (
                <tr key={index} className="border-t hover:bg-gray-50">

                  <td className="p-3 font-medium">
                    {item.itemName}
                  </td>

                  <td className="p-3">
                    {item.quantity}
                  </td>

                  <td className="p-3">
                    {formatCurrency(item.price)}
                  </td>

                  <td className="p-3 font-semibold text-green-600">
                    {formatCurrency(item.totalValue)}
                  </td>

                </tr>
              ))
            )}
          </tbody>

        </table>

        {/* TOTAL */}
        <div className="mt-6 text-right">
          <h2 className="text-xl font-bold text-green-600">
            Total: {formatCurrency(total)}
          </h2>
        </div>

      </div>
    </Page>
  )
}
