import { Activity, TriangleAlert, Map, BarChart2, Radio, Bell, Shield } from 'lucide-react';

const navItems = [
  { id: "feed", icon: TriangleAlert, tooltip: "SOS Feed" },
  { id: "map", icon: Map, tooltip: "Map View" },
  { id: "analytics", icon: BarChart2, tooltip: "Analytics" },
  { id: "comms", icon: Radio, tooltip: "Comms" },
];

export default function Sidebar({ activeView, setActiveView }) {
  return (
    <div className="w-16 h-full bg-gov-navy flex flex-col items-center py-3 flex-shrink-0">
      {/* Logo */}
      <div className="w-10 h-10 bg-gov-blue rounded flex items-center justify-center mb-6">
        <Activity size={20} className="text-white" />
      </div>

      {/* Nav items */}
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <div key={item.id} className="relative group">
              <button
                onClick={() => setActiveView(item.id)}
                className={`w-10 h-10 flex items-center justify-center rounded transition-colors ${
                  isActive
                    ? "bg-gov-blue text-white"
                    : "text-slate-400 hover:bg-slate-700 hover:text-slate-200"
                }`}
              >
                <Icon size={20} />
              </button>
              {/* Tooltip */}
              <div className="absolute left-14 top-1/2 -translate-y-1/2 bg-slate-800 text-white text-xs rounded px-2 py-1 whitespace-nowrap border border-slate-600 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                {item.tooltip}
              </div>
            </div>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="flex flex-col gap-1 items-center">
        <div className="relative group">
          <button className="w-10 h-10 flex items-center justify-center rounded text-slate-400 hover:bg-slate-700 hover:text-slate-200 transition-colors">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <div className="absolute left-14 top-1/2 -translate-y-1/2 bg-slate-800 text-white text-xs rounded px-2 py-1 whitespace-nowrap border border-slate-600 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
            Alerts
          </div>
        </div>
        <div className="relative group">
          <button className="w-10 h-10 flex items-center justify-center rounded text-slate-400 hover:bg-slate-700 hover:text-slate-200 transition-colors">
            <Shield size={20} />
          </button>
          <div className="absolute left-14 top-1/2 -translate-y-1/2 bg-slate-800 text-white text-xs rounded px-2 py-1 whitespace-nowrap border border-slate-600 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
            Auth Status
          </div>
        </div>
      </div>
    </div>
  );
}
