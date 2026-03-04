import {
  FileText,
  Send,
  CheckCircle,
  Clock,
  MoreHorizontal,
} from "lucide-react";

const stats = [
  {
    title: "Total Documents",
    value: "128",
    icon: FileText,
  },
  {
    title: "Sent",
    value: "64",
    icon: Send,
  },
  {
    title: "Completed",
    value: "48",
    icon: CheckCircle,
  },
  {
    title: "Pending",
    value: "16",
    icon: Clock,
  },
];

const recentDocuments = [
  {
    name: "Employment Contract.pdf",
    status: "Completed",
    date: "2 Mar 2026",
  },
  {
    name: "NDA Agreement.pdf",
    status: "Pending",
    date: "1 Mar 2026",
  },
  {
    name: "Freelance Contract.pdf",
    status: "Sent",
    date: "28 Feb 2026",
  },
];

export default function Dashboard() {
  return (
    <div className="flex-1 bg-[#0F172A] min-h-screen p-8 text-gray-200">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-white">Dashboard</h1>
        <p className="text-gray-400 text-sm">
          Overview of your document activity
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition"
            >
              <div className="flex justify-between items-center mb-4">
                <Icon className="text-indigo-400" />
                <MoreHorizontal size={18} className="text-gray-400" />
              </div>

              <h3 className="text-2xl font-bold text-white">
                {stat.value}
              </h3>
              <p className="text-sm text-gray-400">
                {stat.title}
              </p>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Recent Documents */}
        <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">
            Recent Documents
          </h2>

          <div className="space-y-4">
            {recentDocuments.map((doc) => (
              <div
                key={doc.name}
                className="flex justify-between items-center p-4 rounded-xl bg-white/5 hover:bg-white/10 transition"
              >
                <div>
                  <p className="text-sm font-medium text-white">
                    {doc.name}
                  </p>
                  <p className="text-xs text-gray-400">
                    {doc.date}
                  </p>
                </div>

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
              </div>
            ))}
          </div>
        </div>

        {/* Activity Panel */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">
            Activity
          </h2>

          <div className="space-y-4 text-sm">
            <div className="border-l-2 border-indigo-500 pl-4">
              <p className="text-white">NDA signed by John</p>
              <span className="text-gray-400 text-xs">2 hours ago</span>
            </div>

            <div className="border-l-2 border-green-500 pl-4">
              <p className="text-white">Contract completed</p>
              <span className="text-gray-400 text-xs">Yesterday</span>
            </div>

            <div className="border-l-2 border-yellow-500 pl-4">
              <p className="text-white">Reminder sent</p>
              <span className="text-gray-400 text-xs">2 days ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}