import { useEffect, useState, useRef } from "react"
import { Page } from "../components/Page"
import { StatusMessage } from "../components/StatusMessage"
import jsPDF from "jspdf"
import html2canvas from "html2canvas"

// ✅ SERVICE
import { getAccuracyReport } from "../services/ReportsServices/AccuracyReportService"

export default function AccuracyReport() {

  const [data, setData] = useState([])
  const [status, setStatus] = useState(null)
  const reportRef = useRef()

  useEffect(() => {
    fetchData()
  }, [])

  // ================= FETCH =================
  const fetchData = async () => {
    try {
      const res = await getAccuracyReport()
      setData(res)
    } catch {
      setData([])
    }
  }

  // ================= AVG =================
  const avgAccuracy =
    data.length > 0
      ? data.reduce((sum, i) => sum + (i.accuracy || 0), 0) / data.length
      : 0

  // ================= FORMAT =================
  const formatPercent = (val) => `${(val || 0).toFixed(2)} %`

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
      pdf.save("Inventory_Accuracy_Report.pdf")
      setStatus({ type: "success", message: "PDF downloaded successfully" })

    } catch {
      setStatus({ type: "error", message: "PDF generation failed" })
    }
  }

  return (
    <Page
      title="Inventory Accuracy Report"
      intro="Measure stock accuracy based on physical count"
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
              <th className="p-3">System Qty</th>
              <th className="p-3">Counted Qty</th>
              <th className="p-3">Accuracy %</th>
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
                    {item.systemQty}
                  </td>

                  <td className="p-3">
                    {item.countedQty}
                  </td>

                  <td className={`p-3 font-semibold ${
                    item.accuracy >= 90
                      ? "text-green-600"
                      : item.accuracy >= 70
                      ? "text-yellow-600"
                      : "text-red-600"
                  }`}>
                    {formatPercent(item.accuracy)}
                  </td>

                </tr>
              ))
            )}
          </tbody>

        </table>

        {/* AVERAGE */}
        <div className="mt-6 text-right">
          <h2 className="text-xl font-bold text-green-600">
            Average Accuracy: {formatPercent(avgAccuracy)}
          </h2>
        </div>

      </div>
    </Page>
  )
}
