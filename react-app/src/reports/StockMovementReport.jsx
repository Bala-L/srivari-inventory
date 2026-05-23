import { useEffect, useState, useRef } from "react"
import { Page } from "../components/Page"
import { StatusMessage } from "../components/StatusMessage"
import jsPDF from "jspdf"
import html2canvas from "html2canvas"

// ✅ SERVICE
import { getStockMovementReport } from "../services/ReportsServices/StockMovementReportService"

export default function StockMovementReport() {

  const [data, setData] = useState([])
  const [status, setStatus] = useState(null)
  const reportRef = useRef()

  useEffect(() => {
    fetchData()
  }, [])

  // ================= FETCH =================
  const fetchData = async () => {
    try {
      const res = await getStockMovementReport()
      setData(res)
    } catch (err) {
      setData([])
    }
  }

  // ================= DATE FORMAT =================
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN")
  }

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
      pdf.save("Stock_Movement_Report.pdf")
      setStatus({ type: "success", message: "PDF downloaded successfully" })

    } catch (err) {
      setStatus({ type: "error", message: "PDF generation failed" })
    }
  }

  return (
    <Page
      title="Stock Movement Report"
      intro="Track all stock movements"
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
              <th className="p-3">Type</th>
              <th className="p-3">Quantity</th>
              <th className="p-3">Date</th>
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
              data.map((row) => (
                <tr key={row.id} className="border-t hover:bg-gray-50">

                  <td className="p-3 font-medium">
                    {row.item?.name || "-"}
                  </td>

                  <td className={`p-3 font-semibold ${
                    row.type === "IN"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}>
                    {row.type}
                  </td>

                  <td className="p-3">
                    {row.quantity}
                  </td>

                  <td className="p-3">
                    {formatDate(row.createdAt)}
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
