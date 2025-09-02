

import React, { useEffect, useState, useMemo, useRef } from "react";
import SideMenu from "../dashboard/sidemenu/SideMenu";
import Header from "../dashboard/header/Header";
import Memory from "../dashboard/memoryDetails/Memory";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import {
  FiSearch,
  FiClock,
  FiGlobe,
  FiFilter,
  FiCheckCircle,
  FiDatabase,
  FiActivity,
  FiArrowLeft,
  FiArrowRight,
} from "react-icons/fi";

import { Globe, Eye, ClockAlert, CircleCheck, Wrench, ClipboardCopy, Share, Download } from 'lucide-react';

import "../../scrollBar.css"; // Custom Scrollbar

function QueryLogs() {
  const [logs, setLogs] = useState([]);
  const token = localStorage.getItem("token");

  // Loading state
  const [loading, setLoading] = useState(true);

  // const [selectAll, setSelectAll] = useState(false);
  const [selectedLogs, setSelectedLogs] = useState([]);

  // Viewdata popup
  const [showDetails, setShowDetails] = useState(false);
  const [selectedLog, setSelectedLog] = useState(null);

  // Filters
  const [timeRange, setTimeRange] = useState("24H");
  const [domain, setDomain] = useState("All");
  const [status, setStatus] = useState("All");
  const [search, setSearch] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 25;

  // Ref for scrollable logs container
  const logsContainerRef = useRef(null);

  // Fetch logs
  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/analytics/query-logs", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        // simulate 3s delay before showing data
        setTimeout(() => {
          setLogs(data);
          setLoading(false);
        }, 3000);

        // setLogs(data);
      } catch (err) {
        console.error("Error fetching logs:", err);
        setLoading(false);
      }
    };
    fetchLogs();
  }, [token]);

  // Filtering logic
  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const matchesSearch =
        search === "" || log.domain.toLowerCase().includes(search.toLowerCase());
      const matchesDomain = domain === "All" || log.queryType === domain;

      // Fix status filter (case-insensitive)
      const matchesStatus =
        status === "All" || log.status?.toLowerCase() === status.toLowerCase();

      const logTime = new Date(log.timestamp);
      const now = new Date();
      let matchesTime = true;
      if (timeRange === "24H") matchesTime = logTime >= new Date(now - 24 * 60 * 60 * 1000);
      else if (timeRange === "7D") matchesTime = logTime >= new Date(now - 7 * 24 * 60 * 60 * 1000);
      else if (timeRange === "15D") matchesTime = logTime >= new Date(now - 15 * 24 * 60 * 60 * 1000);
      else if (timeRange === "30D") matchesTime = logTime >= new Date(now - 30 * 24 * 60 * 60 * 1000);

      return matchesSearch && matchesDomain && matchesStatus && matchesTime;
    });
  }, [logs, search, domain, status, timeRange]);

  // Pagination
  const totalPages = Math.ceil(filteredLogs.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const currentLogs = filteredLogs.slice(startIndex, startIndex + pageSize);

  // Auto scroll to top when page changes
  useEffect(() => {
    if (logsContainerRef.current) {
      logsContainerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentPage]);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <SideMenu />
      <div className="flex-1 flex flex-col bg-gray-900">
        <Header />
        <Memory />

        {/* Filters */}
        <div className="p-6 bg-gray-800 shadow-md rounded-xl m-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 text-sm items-center">
          {/* Search */}
          <div className="relative">
            <input
              type="search"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              placeholder="Search by domain..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-gray-600 rounded-md bg-gray-900 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-gray-400 transition"
            />
            <FiSearch className="absolute left-2.5 top-2.5 text-gray-400 text-lg" />
          </div>

          {/* Time Range */}
          <div className="relative flex items-center">
            <FiClock className="absolute left-2.5 text-gray-400 text-lg pointer-events-none" />
            <select
              value={timeRange}
              onChange={(e) => { setTimeRange(e.target.value); setCurrentPage(1); }}
              className="w-full pl-8 pr-8 py-2 text-sm border border-gray-600 rounded-md bg-gray-900 text-gray-200 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-gray-400 transition"
            >
              <option value="24H">Last 24H</option>
              <option value="7D">Last 7 Days</option>
              <option value="15D">Last 15 Days</option>
              <option value="30D">Last 30 Days</option>
            </select>
          </div>

          {/* Domain */}
          <div className="relative flex items-center">
            <FiFilter className="absolute left-2.5 text-gray-400 text-lg pointer-events-none" />
            <select
              value={domain}
              onChange={(e) => { setDomain(e.target.value); setCurrentPage(1); }}
              className="w-full pl-8 pr-8 py-2 text-sm border border-gray-600 rounded-md bg-gray-900 text-gray-200 appearance-none focus:outline-none focus:ring-2 focus:ring-green-500 hover:border-gray-400 transition"
            >
              <option value="All">All Domains</option>
              <option value="A">A</option>
              <option value="AAAA">AAAA</option>
              <option value="CNAME">CNAME</option>
              <option value="MX">MX</option>
              <option value="TXT">TXT</option>
              <option value="NS">NS</option>
            </select>
          </div>

          {/* Status */}
          <div className="relative flex items-center">
            <FiGlobe className="absolute left-2.5 text-gray-400 text-lg pointer-events-none" />
            <select
              value={status}
              onChange={(e) => { setStatus(e.target.value); setCurrentPage(1); }}
              className="w-full pl-8 pr-8 py-2 text-sm border border-gray-600 rounded-md bg-gray-900 text-gray-200 appearance-none focus:outline-none focus:ring-2 focus:ring-purple-500 hover:border-gray-400 transition"
            >
              <option value="All">All Status</option>
              <option value="Success">Success</option>
              <option value="Failed">Failed</option>
            </select>
          </div>

          {/* Apply + Reset Buttons */}
          <div className="flex items-center justify-end gap-3">
            <button
              onClick={() => console.log({ search, timeRange, domain, status })}
              className="flex items-center gap-2 px-5 py-2 text-sm font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-400 transition"
            >
              <FiCheckCircle className="text-lg" /> Apply
            </button>

            <button
              onClick={() => {
                setSearch("");
                setTimeRange("24H");
                setDomain("All");
                setStatus("All");
                setCurrentPage(1);
              }}
              className="flex items-center gap-2 px-5 py-2 text-sm font-medium bg-gray-600 text-white rounded-md hover:bg-gray-500 focus:ring-2 focus:ring-gray-400 transition"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Logs Table */}
        <div className="m-4 -mt-2 bg-gray-800 rounded-xl shadow-md flex-1 flex flex-col overflow-hidden">

          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-gray-700 text-gray-300 text-sm">
            <div className="flex items-center gap-3">
              {/* Select All Checkbox */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedLogs.length === currentLogs.length && currentLogs.length > 0}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedLogs(currentLogs); // select all logs on current page
                    } else {
                      setSelectedLogs([]);
                    }
                  }}
                />
                <span>Select All</span>
              </label>

              {/* Download PDF button */}
              {selectedLogs.length > 0 && (
                <button
                  onClick={() => {
                    const doc = new jsPDF();
                    doc.setFontSize(14);
                    doc.text("DNS Query Logs", 14, 15);

                    const tableColumn = ["Domain", "Query Type", "Client IP", "Response Time", "Status", "Timestamp"];
                    const tableRows = selectedLogs.map((log) => [
                      log.domain,
                      log.queryType,
                      log.clientIP,
                      `${log.responseTime} ms`,
                      log.status,
                      new Date(log.timestamp).toLocaleString(),
                    ]);

                    autoTable(doc, {
                      head: [tableColumn],
                      body: tableRows,
                      startY: 25,
                    });

                    doc.save("query_logs.pdf");
                  }}
                  className="bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1 rounded-md transition"
                >
                  Download PDF
                </button>
              )}
            </div>

            {/* Results Info */}
            <span className="text-xs">
              Showing {startIndex + 1} - {startIndex + currentLogs.length} of {filteredLogs.length} results
            </span>
          </div>


          {/* Scrollable Table */}
          <div ref={logsContainerRef} className="overflow-y-auto flex-1 scrollbar-custom">
            <table className="w-full text-sm text-gray-300">
              <thead className="bg-gray-900 text-gray-400 uppercase text-xs sticky top-0">
                <tr>
                  <th className="px-4 py-3 text-left">
                    <div className="flex items-center gap-2">
                      <FiClock className="text-gray-400" size={16} />
                      <span>Timestamp</span>
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left">
                    <div className="flex items-center gap-2">
                      <FiGlobe className="text-gray-400" size={16} />
                      <span>Domain</span>
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left">
                    <div className="flex items-center gap-2">
                      <FiDatabase className="text-gray-400" size={16} />
                      <span>Query Type</span>
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left">
                    <div className="flex items-center gap-2">
                      <FiActivity className="text-gray-400" size={16} />
                      <span>Client IP</span>
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left">
                    <div className="flex items-center gap-2">
                      <ClockAlert className="text-gray-400" size={16} />
                      <span>Response Time</span>
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left">
                    <div className="flex items-center gap-2">
                      <CircleCheck className="text-gray-400" size={16} />
                      <span>Status</span>
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left">
                    <div className="flex items-center gap-2">
                      <Wrench className="text-gray-400" size={16} />
                      <span>Actions</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {loading ? (
                  <tr>
                    <td colSpan="7" className="px-4 py-10 text-center">
                      <div className="flex justify-center">
                        <div className="w-8 h-8 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                      </div>
                      <p className="mt-3 text-gray-400 text-sm">Loading logs...</p>
                    </td>
                  </tr>
                ) : currentLogs.length > 0 ? (
                  currentLogs.map((log, idx) => (
                    <tr key={idx} className="hover:bg-gray-700 transition">
                      <td className="px-4 py-3">{new Date(log.timestamp).toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2 text-blue-400">
                          <Globe size={14} />
                          <span>{log.domain}</span>
                        </div>
                      </td>
                      <td className="px-10 py-3">{log.queryType}</td>
                      <td className="px-6 py-3">{log.clientIP}</td>
                      <td className="px-14 py-3">{log.responseTime}ms</td>
                      <td
                        className={`px-8 py-3 font-medium ${log.status?.toLowerCase() === "success"
                          ? "text-green-400"
                          : "text-red-400"
                          }`}
                      >
                        {log.status}
                      </td>
                      <td className="px-14 py-4">
                        <div className="flex items-center gap-3 text-gray-300">
                          <Eye
                            size={16}
                            className="cursor-pointer hover:text-blue-400"
                            onClick={() => {
                              setSelectedLog(log);
                              setShowDetails(true);
                            }}
                          />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-4 py-6 text-center text-gray-500">
                      No logs found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          <div className="flex justify-between items-center p-4 text-xs text-gray-400 bg-gray-700">
            <span>Page {currentPage} of {totalPages || 1}</span>
            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                disabled={currentPage === 1}
                className={`flex items-center gap-1 px-3 py-1 rounded transition-all duration-300 ease-in-out 
        ${currentPage === 1
                    ? "bg-gray-500 cursor-not-allowed"
                    : "bg-gray-600 hover:bg-blue-500 hover:scale-105 hover:shadow-md"}`}
              >
                <FiArrowLeft /> Prev
              </button>
              <button
                onClick={handleNext}
                disabled={currentPage === totalPages || totalPages === 0}
                className={`flex items-center gap-1 px-3 py-1 rounded transition-all duration-300 ease-in-out 
        ${currentPage === totalPages || totalPages === 0
                    ? "bg-gray-500 cursor-not-allowed"
                    : "bg-gray-600 hover:bg-blue-500 hover:scale-105 hover:shadow-md"}`}
              >
                Next <FiArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Details Popup */}
      {showDetails && selectedLog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 animate-fadeIn">
          <div className="bg-gray-900 p-6 rounded-xl shadow-lg w-[400px] relative">
            <h2 className="text-lg font-semibold mb-4 text-white">Query Details</h2>
            <div className="space-y-2 text-gray-300 text-sm">
              <p><span className="font-medium">Domain:</span> {selectedLog.domain}</p>
              <p><span className="font-medium">Query Type:</span> {selectedLog.queryType}</p>
              <p><span className="font-medium">Client IP:</span> {selectedLog.clientIP}</p>
              <p><span className="font-medium">Response Time:</span> {selectedLog.responseTime} ms</p>
              <p><span className="font-medium">Status:</span> {selectedLog.status}</p>
              <p><span className="font-medium">Timestamp:</span> {new Date(selectedLog.timestamp).toLocaleString()}</p>
            </div>

            {/* Buttons */}
            <div className="flex justify-between mt-6 gap-2">
              {/* Copy Button */}
              <button
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-1.5 px-2 rounded-md text-xs font-medium transition"
                onClick={() => {
                  const details = `
Domain: ${selectedLog.domain}
Query Type: ${selectedLog.queryType}
Client IP: ${selectedLog.clientIP}
Response Time: ${selectedLog.responseTime} ms
Status: ${selectedLog.status}
Timestamp: ${new Date(selectedLog.timestamp).toLocaleString()}
`;
                  navigator.clipboard.writeText(details);

                }}
              >
                <ClipboardCopy size={14} />
                Copy
              </button>

              {/* Share Button */}
              <button
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-1.5 px-2 rounded-md text-xs font-medium transition"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: "Query Log Details",
                      text: `Query Details:\nDomain: ${selectedLog.domain}\nQuery Type: ${selectedLog.queryType}\nClient IP: ${selectedLog.clientIP}\nResponse Time: ${selectedLog.responseTime} ms\nStatus: ${selectedLog.status}\nTimestamp: ${new Date(selectedLog.timestamp).toLocaleString()}`
                    });
                  } else {
                    alert("Sharing not supported in this browser.");
                  }
                }}
              >
                <Share size={14} />
                Share
              </button>

              {/* Download Button */}
              <button
                className="flex-1 flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white py-1.5 px-2 rounded-md text-xs font-medium transition"
                onClick={() => {
                  const details = `
Domain: ${selectedLog.domain}
Query Type: ${selectedLog.queryType}
Client IP: ${selectedLog.clientIP}
Response Time: ${selectedLog.responseTime} ms
Status: ${selectedLog.status}
Timestamp: ${new Date(selectedLog.timestamp).toLocaleString()}
`;
                  const blob = new Blob([details], { type: "text/plain" });
                  const link = document.createElement("a");
                  link.href = URL.createObjectURL(blob);
                  link.download = "query-details.txt";
                  link.click();
                }}
              >
                <Download size={14} />
                Download
              </button>
            </div>


            {/* Close button */}
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-white"
              onClick={() => setShowDetails(false)}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Fade-in animation styles */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(5px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn {
            animation: fadeIn 0.5s ease-in-out;
          }
        `}
      </style>
    </div>
  );
}

export default QueryLogs;
