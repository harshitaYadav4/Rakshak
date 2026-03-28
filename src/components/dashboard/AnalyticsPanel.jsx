import { useMemo } from 'react';
import { Flame, Droplets, Heart, TriangleAlert, MoveDown, Wind, BarChart2, AlertCircle, CheckCircle } from 'lucide-react';

const iconComponents = {
  Fire: Flame,
  Flood: Droplets,
  Medical: Heart,
  Collapse: TriangleAlert,
  Landslide: MoveDown,
  Wind: Wind,
};

export default function AnalyticsPanel({ incidents }) {
  const stats = useMemo(() => {
    const total = incidents.length;
    const active = incidents.filter(i => i.status === "active").length;
    const resolved = incidents.filter(i => i.status === "resolved").length;
    const dispatched = incidents.filter(i => i.status === "dispatched").length;
    const high = incidents.filter(i => i.priority === "HIGH").length;
    const medium = incidents.filter(i => i.priority === "MEDIUM").length;
    const low = incidents.filter(i => i.priority === "LOW").length;

    // Type breakdown
    const typeMap = {};
    incidents.forEach(i => {
      typeMap[i.type] = (typeMap[i.type] || 0) + 1;
    });

    return { total, active, resolved, dispatched, high, medium, low, typeMap };
  }, [incidents]);

  return (
    <div className="p-6 overflow-y-auto h-full">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <BarChart2 size={20} className="text-slate-700" />
          <h2 className="font-semibold text-slate-900 text-lg">Analytics Overview</h2>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white border border-slate-200 p-4 rounded-sm border-l-4 border-l-slate-400">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-1">Total Requests</p>
            <p className="text-3xl font-black text-slate-800">{stats.total}</p>
          </div>
          <div className="bg-white border border-slate-200 p-4 rounded-sm border-l-4 border-l-red-500">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-1">Active</p>
            <div className="flex items-center gap-2">
              <AlertCircle size={16} className="text-red-500" />
              <p className="text-3xl font-black text-red-600">{stats.active}</p>
            </div>
          </div>
          <div className="bg-white border border-slate-200 p-4 rounded-sm border-l-4 border-l-green-500">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-1">Resolved</p>
            <div className="flex items-center gap-2">
              <CheckCircle size={16} className="text-green-500" />
              <p className="text-3xl font-black text-green-600">{stats.resolved}</p>
            </div>
          </div>
        </div>

        {/* Priority Distribution */}
        <div className="bg-white border border-slate-200 p-4 rounded-sm mb-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">Priority Distribution</h3>

          <div className="space-y-3">
            {/* HIGH */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-semibold text-slate-700">HIGH</span>
                <span className="text-sm font-mono text-slate-500">{stats.high}</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-red-500 rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${stats.total > 0 ? (stats.high / stats.total) * 100 : 0}%` }}
                ></div>
              </div>
            </div>

            {/* MEDIUM */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-semibold text-slate-700">MEDIUM</span>
                <span className="text-sm font-mono text-slate-500">{stats.medium}</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-500 rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${stats.total > 0 ? (stats.medium / stats.total) * 100 : 0}%` }}
                ></div>
              </div>
            </div>

            {/* LOW */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-semibold text-slate-700">LOW</span>
                <span className="text-sm font-mono text-slate-500">{stats.low}</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-slate-400 rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${stats.total > 0 ? (stats.low / stats.total) * 100 : 0}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Type Breakdown */}
        <div className="bg-white border border-slate-200 p-4 rounded-sm">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">Type Breakdown</h3>
          <div className="space-y-2">
            {Object.entries(stats.typeMap).map(([type, count]) => {
              const Icon = iconComponents[type];
              return (
                <div key={type} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                  <div className="flex items-center gap-2">
                    {Icon && <Icon size={16} className="text-slate-500" />}
                    <span className="text-sm font-medium text-slate-700">{type}</span>
                  </div>
                  <span className="text-xs font-mono font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-sm">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
