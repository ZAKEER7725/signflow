import { useState } from "react";
import { FileText, Filter } from "lucide-react";

const auditData = [
  {
    id: 1,
    document: "Employment Contract.pdf",
    event: "Document Created",
    user: "Alex Johnson",
    ip: "192.168.1.10",
    device: "Chrome on Windows",
    time: "02 Mar 2026 - 10:32 AM",
    type: "info",
  },
  {
    id: 2,
    document: "Employment Contract.pdf",
    event: "Document Sent",
    user: "Alex Johnson",
    ip: "192.168.1.10",
    device: "Chrome on Windows",
    time: "02 Mar 2026 - 10:45 AM",
    type: "sent",
  },
  {
    id: 3,
    document: "Employment Contract.pdf",
    event: "Signed by John Doe",
    user: "John Doe",
    ip: "103.25.55.20",
    device: "Safari on iPhone",
    time: "02 Mar 2026 - 12:10 PM",
    type: "completed",
  },
];

export default function AuditTrail() {
  const [selectedDoc, setSelectedDoc] = useState("All");

  const documents = ["All", ...new Set(auditData.map(a => a.document))];

  const filteredData =
    selectedDoc === "All"
      ? auditData
      : auditData.filter(a => a.document === selectedDoc);

  return (
    <div className="flex-1 bg-[#0F172A] min-h-screen p-8 text-gray-200">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Audit Trail</h1>
          <p className="text-gray-400 text-sm">
            Track all document activities and security logs
          </p>
        </div>

        {/* Document Filter */}
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2">
          <Filter size={16} className="text-gray-400" />
          <select
            value={selectedDoc}
            onChange={(e) => setSelectedDoc(e.target.value)}
            className="bg-transparent text-sm focus:outline-none"
          >
            {documents.map((doc) => (
              <option key={doc} value={doc} className="bg-[#0F172A]">
                {doc}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative border-l border-white/10 pl-6 space-y-8">
        {filteredData.map((log) => (
          <div key={log.id} className="relative">
            
            {/* Dot */}
            <div
              className={`absolute -left-2.5 top-2 w-4 h-4 rounded-full
                ${
                  log.type === "completed"
                    ? "bg-green-500"
                    : log.type === "sent"
                    ? "bg-indigo-500"
                    : "bg-gray-500"
                }`}
            />

            {/* Card */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-5">
              
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <FileText size={16} className="text-indigo-400" />
                  <span className="text-white font-medium text-sm">
                    {log.event}
                  </span>
                </div>

                <span className="text-xs text-gray-400">
                  {log.time}
                </span>
              </div>

              <div className="text-xs text-gray-400 space-y-1">
                <p><span className="text-gray-300">Document:</span> {log.document}</p>
                <p><span className="text-gray-300">User:</span> {log.user}</p>
                <p><span className="text-gray-300">IP Address:</span> {log.ip}</p>
                <p><span className="text-gray-300">Device:</span> {log.device}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}