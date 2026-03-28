import { Radio, MapPin, Clock, TriangleAlert as TriangleAlertIcon, Flame, Droplets, Heart, MoveDown, Wind } from 'lucide-react';
import { motion } from 'framer-motion';
import PriorityBadge from '../common/PriorityBadge';

const iconComponents = {
  Flame, Droplets, Heart, TriangleAlert: TriangleAlertIcon, MoveDown, Wind,
};

const TYPE_ICON_MAP = {
  Fire: "Flame",
  Flood: "Droplets",
  Medical: "Heart",
  Collapse: "TriangleAlert",
  Landslide: "MoveDown",
  Wind: "Wind",
};

function StatusBadge({ status }) {
  const config = {
    active: { label: "Unassigned", cls: "bg-slate-100 text-slate-600 border-slate-200" },
    dispatched: { label: "Dispatched", cls: "bg-blue-50 text-blue-700 border-blue-200" },
    resolved: { label: "Resolved", cls: "bg-green-50 text-green-700 border-green-200" },
  };
  const c = config[status] || config.active;
  return (
    <span className={`text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded-sm border ${c.cls}`}>
      {c.label}
    </span>
  );
}

export default function SOSFeed({ incidents, selectedId, onSelect, filterPriority, setFilterPriority }) {
  const filters = ["all", "HIGH", "MEDIUM", "LOW"];
  const filterColors = {
    all: "bg-slate-700 text-white",
    HIGH: "bg-red-600 text-white",
    MEDIUM: "bg-amber-500 text-white",
    LOW: "bg-green-700 text-white",
  };

  return (
    <div className="w-80 h-full flex flex-col bg-white border-r border-slate-200 flex-shrink-0">
      {/* Header - sticky */}
      <div className="px-4 py-3 border-b border-slate-200 flex-shrink-0">
        <div className="flex items-center gap-2 mb-1">
          <Radio size={16} className="text-red-500" />
          <h2 className="font-semibold text-slate-900 text-sm">Live SOS Feed</h2>
        </div>
        <p className="text-xs text-slate-500 mb-3">Real-time disaster requests</p>

        {/* Filter pills */}
        <div className="flex gap-1.5">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilterPriority(f)}
              className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-sm transition-colors ${
                filterPriority === f
                  ? filterColors[f]
                  : "border border-slate-200 text-slate-500 hover:bg-slate-50"
              }`}
            >
              {f === "all" ? "All" : f}
            </button>
          ))}
        </div>
      </div>

      {/* Incident list - scrollable */}
      <div className="flex-1 overflow-y-auto">
        {incidents.map((inc) => {
          const isSelected = inc.id === selectedId;
          const borderColor = inc.priority === "HIGH" ? "border-l-red-500" : inc.priority === "MEDIUM" ? "border-l-amber-500" : "border-l-green-600";
          const TypeIcon = iconComponents[TYPE_ICON_MAP[inc.type]];
          const isHighActive = inc.priority === "HIGH" && inc.status !== "resolved";

          return (
            <motion.div
              key={inc.id}
              onClick={() => onSelect(inc.id)}
              className={`px-3 py-3 border-b border-slate-100 border-l-4 cursor-pointer transition-colors ${borderColor} ${
                isSelected ? "ring-2 ring-gov-blue ring-offset-1 bg-blue-50" : ""
              } ${
                inc.status === "resolved" ? "opacity-60" : ""
              } ${
                inc.priority === "HIGH" && inc.status === "active" && !isSelected ? "bg-red-50/60" : ""
              }`}
              {...(isHighActive ? {
                animate: { borderLeftColor: ["#ef4444", "#fca5a5", "#ef4444"] },
                transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
              } : {})}
            >
              {/* Row 1: Priority + Type icon + Location + Status */}
              <div className="flex items-center gap-1.5 mb-1">
                <PriorityBadge priority={inc.priority} size="sm" />
                {TypeIcon && <TypeIcon size={13} className="text-slate-500" />}
                <span className="text-[11px] text-slate-500 truncate flex-1">{inc.location}</span>
                <StatusBadge status={inc.status} />
              </div>

              {/* Row 2: Title */}
              <p className="font-semibold text-slate-800 text-sm leading-snug mb-1">{inc.title}</p>

              {/* Row 3: Location */}
              <div className="flex items-center gap-1 text-xs text-slate-500 mb-0.5">
                <MapPin size={11} />
                <span className="truncate">{inc.location}</span>
              </div>

              {/* Row 4: Time */}
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <Clock size={11} />
                <span>{inc.time}</span>
              </div>

              {/* Row 5: Duplicate badge */}
              {inc.isDuplicate && (
                <div className="mt-1.5">
                  <span className="text-[10px] bg-yellow-100 text-yellow-800 border border-yellow-200 px-2 py-0.5 rounded-sm inline-flex items-center gap-1">
                    ⚠ {inc.duplicateCount} duplicate reports
                  </span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
