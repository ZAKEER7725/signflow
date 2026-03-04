import { 
  LayoutDashboard, 
  FileText, 
  Layers, 
  Shield, 
  Settings, 
  Plus 
} from "lucide-react";

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard, active: true },
  { name: "Documents", icon: FileText },
  { name: "Templates", icon: Layers },
  { name: "Audit Trail", icon: Shield },
  { name: "Settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="w-72 h-screen bg-[#0B1220] text-gray-300 flex flex-col justify-between p-6 ">
      
      {/* Top Section */}
      <div>
        {/* Logo */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-linear-to-tr from-purple-500 to-indigo-500">
            <FileText className="text-white w-5 h-5" />
          </div>
          <div>
            <h1 className="text-white font-semibold text-lg">SignFlow</h1>
            <p className="text-xs text-gray-400">E-Signature Platform</p>
          </div>
        </div>

        {/* Send Document Button */}
        <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-white bg-linear-to-r from-purple-600 to-indigo-600 hover:opacity-90 transition mb-8">
          <Plus size={18} />
          Send Document
        </button>

        {/* Navigation */}
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition
                  ${
                    item.active
                      ? "bg-indigo-600/20 text-indigo-400 border border-indigo-500/30"
                      : "hover:bg-white/5 hover:text-white"
                  }`}
              >
                <Icon size={18} />
                <span className="text-sm font-medium">{item.name}</span>
                {item.active && (
                  <span className="ml-auto w-2 h-2 rounded-full bg-indigo-400"></span>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="space-y-6">
        {/* Usage Card */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
          <div className="flex justify-between text-sm mb-2">
            <span>Usage</span>
            <span className="text-gray-400">23 sent</span>
          </div>

          <div className="w-full h-2 bg-gray-700 rounded-full mb-2">
            <div className="h-2 w-1/4 bg-linear-to-r from-purple-500 to-indigo-500 rounded-full"></div>
          </div>

          <div className="flex justify-between text-xs text-gray-400">
            <span>Pro Plan</span>
            <span>100 limit</span>
          </div>
        </div>

        {/* Profile */}
        <div className="flex items-center gap-3 pt-4 border-t border-white/10">
          <div className="w-10 h-10 rounded-full bg-linear-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-white font-semibold">
            ZS
          </div>
          <div>
            <p className="text-sm text-white font-medium">Alex Johnson</p>
            <p className="text-xs text-gray-400">alex@signflow.io</p>
          </div>
        </div>
      </div>
    </aside>
  );
}