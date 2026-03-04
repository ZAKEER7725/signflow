import { useState } from "react";
import {
  Search,
  MoreVertical,
  FileText,
} from "lucide-react";

const documentsData = [
  {
    id: 1,
    name: "Employment Contract.pdf",
    recipient: "John Doe",
    status: "Completed",
    date: "2 Mar 2026",
  },
  {
    id: 2,
    name: "NDA Agreement.pdf",
    recipient: "Sarah Smith",
    status: "Pending",
    date: "1 Mar 2026",
  },
  {
    id: 3,
    name: "Freelance Contract.pdf",
    recipient: "Mike Ross",
    status: "Sent",
    date: "28 Feb 2026",
  },
];

export default function Documents() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredDocs = documentsData.filter((doc) => {
    const matchesSearch = doc.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ? true : doc.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="flex-1 bg-[#0F172A] min-h-screen p-8 text-gray-200">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Documents</h1>
          <p className="text-gray-400 text-sm">
            Manage and track your documents
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search documents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-3 mb-6">
        {["All", "Sent", "Completed", "Pending"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition
              ${
                filter === status
                  ? "bg-indigo-600 text-white"
                  : "bg-white/5 border border-white/10 hover:bg-white/10"
              }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-white/5 text-gray-400">
            <tr>
              <th className="text-left px-6 py-4">Document</th>
              <th className="text-left px-6 py-4">Recipient</th>
              <th className="text-left px-6 py-4">Status</th>
              <th className="text-left px-6 py-4">Date</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>

          <tbody>
            {filteredDocs.map((doc) => (
              <tr
                key={doc.id}
                className="border-t border-white/10 hover:bg-white/5 transition"
              >
                <td className="px-6 py-4 flex items-center gap-3">
                  <FileText size={18} className="text-indigo-400" />
                  <span className="text-white">{doc.name}</span>
                </td>

                <td className="px-6 py-4 text-gray-300">
                  {doc.recipient}
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-medium
                      ${
                        doc.status === "Completed"
                          ? "bg-green-500/20 text-green-400"
                          : doc.status === "Pending"
                          ? "bg-yellow-500/20 text-yellow-400"
                          : "bg-indigo-500/20 text-indigo-400"
                      }`}
                  >
                    {doc.status}
                  </span>
                </td>

                <td className="px-6 py-4 text-gray-400">
                  {doc.date}
                </td>

                <td className="px-6 py-4 text-right">
                  <button className="p-2 hover:bg-white/10 rounded-lg">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}

            {filteredDocs.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="text-center py-10 text-gray-400"
                >
                  No documents found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}