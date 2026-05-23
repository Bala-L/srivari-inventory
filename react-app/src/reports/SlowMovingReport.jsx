import { useEffect, useState, useRef } from "react"
import { Page } from "../components/Page"
import { StatusMessage } from "../components/StatusMessage"
import jsPDF from "jspdf"
import html2canvas from "html2canvas"

// ✅ SERVICE
import { getSlowMovingReport } from "../services/ReportsServices/SlowMovingReportService"

export default function SlowMovingReport() {

  const [items, setItems] = useState([])
  const [status, setStatus] = useState(null)
  const reportRef = useRef()

  useEffect(() => {
    fetchData()
  }, [])

  // ================= FETCH =================
  const fetchData = async () => {
    try {
      const res = await getSlowMovingReport()
      setItems(res)
    } catch (err) {
      setItems([])
    }
  }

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

      const canvas = await html2canvas(element, { scale: 2 }) // 🔥 better quality
      const imgData = canvas.toDataURL("image/png")

      const pdf = new jsPDF("p", "mm", "a4")

      const imgWidth = 210
      const imgHeight = (canvas.height * imgWidth) / canvas.width

      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight)
      pdf.save("Slow_Moving_Items_Report.pdf")
      setStatus({ type: "success", message: "PDF downloaded successfully" })

    } catch (err) {
      setStatus({ type: "error", message: "PDF generation failed" })
    }
  }

  return (
    <Page
      title="Slow-Moving Items Report"
      intro="Identify items with low or no movement"
    >
      <StatusMessage status={status} className="mb-4" />

      {/* 🔘 DOWNLOAD BUTTON */}
      <div className="mb-4 text-right">
        <button
          onClick={downloadPDF}
          className="px-6 py-3 rounded-xl text-white font-semibold 
                     bg-gradient-to-r from-pink-500 to-purple-600 
                     hover:from-pink-600 hover:to-purple-700 
                     transition duration-200 shadow-lg"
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
              <th className="p-3">Stock</th>
              <th className="p-3">Price</th>
            </tr>
          </thead>

          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center p-4 text-gray-500">
                  No slow-moving items 🎉
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={item.id} className="border-t hover:bg-gray-50">

                  <td className="p-3 font-medium">
                    {item.name}
                  </td>

                  <td className="p-3">
                    {item.quantity}
                  </td>

                  <td className="p-3 text-green-600 font-semibold">
                    {formatCurrency(item.price)}
                  </td>

                </tr>
              ))
            )}
          </tbody>

        </table>

      </div>
    </Page>
  )
}
