import { MapPin, Clock, Users, Zap, TriangleAlert, CheckCircle, Radio } from 'lucide-react';
import PriorityBadge from '../common/PriorityBadge';
import ActionButton from '../common/ActionButton';

function getAISuggestion(incident) {
  if (!incident) return "";
  const { type, message } = incident;
  const msgLower = (message || "").toLowerCase();

  if (type === "Fire" || msgLower.includes("fire")) {
    return "Suggested: Alert Fire Unit 4. Deploy Aerial Ladder. Coordinate with electricity board for power shutoff.";
  }
  if (type === "Flood" || msgLower.includes("flood") || msgLower.includes("water")) {
    return "Suggested: Deploy Rescue Boat. Alert NDRF. Issue traffic diversion and waterlogging advisory.";
  }
  if (type === "Medical") {
    return "Suggested: Dispatch 2x Ambulances. Alert nearest trauma center. Request off-duty paramedics.";
  }
  if (type === "Collapse") {
    return "Suggested: NDRF Heavy Rescue Team. K9 search units. Establish 200m safety perimeter immediately.";
  }
  return incident.aiSuggestion || "No AI suggestion available.";
}

function StatusText({ status }) {
  const config = {
    active: { label: "Active", cls: "text-red-600" },
    dispatched: { label: "Dispatched", cls: "text-blue-600" },
    resolved: { label: "Resolved", cls: "text-green-600" },
  };
  const c = config[status] || config.active;
  return <span className={`font-semibold text-sm ${c.cls}`}>{c.label}</span>;
}

export default function ActionCenter({ incident, onDispatch, onResolve }) {
  if (!incident) {
    return (
      <div className="w-80 h-full flex flex-col items-center justify-center bg-white border-l border-slate-200 flex-shrink-0">
        <MapPin size={32} className="text-slate-300 mb-3" />
        <p className="text-sm text-slate-400 font-medium">Select an incident to view details</p>
      </div>
    );
  }

  const severityBg = {
    HIGH: "bg-red-50 border-red-200",
    MEDIUM: "bg-amber-50 border-amber-200",
    LOW: "bg-green-50 border-green-200",
  };

  const aiSuggestion = getAISuggestion(incident);

  return (
    <div className="w-80 h-full flex flex-col bg-white border-l border-slate-200 flex-shrink-0 overflow-y-auto">
      <div className="p-4 flex flex-col gap-4">
        {/* Header */}
        <div>
          <p className="font-mono text-xs text-slate-500 mb-1">{incident.id}</p>
          <h3 className="font-semibold text-lg text-slate-900 leading-snug mb-2">{incident.title}</h3>
          <div className="flex items-center gap-2 mb-2">
            <PriorityBadge priority={incident.priority} />
            <span className={`text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded-sm border ${
              incident.status === "active"
                ? "bg-slate-100 text-slate-600 border-slate-200"
                : incident.status === "dispatched"
                ? "bg-blue-50 text-blue-700 border-blue-200"
                : "bg-green-50 text-green-700 border-green-200"
            }`}>
              {incident.status}
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-500">
            <MapPin size={12} />
            <span>{incident.location}</span>
          </div>
        </div>

        {/* Meta grid */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-slate-50 border border-slate-100 rounded-sm p-2">
            <p className="text-[10px] uppercase tracking-wider text-slate-400 mb-1">Reported</p>
            <div className="flex items-center gap-1">
              <Clock size={12} className="text-slate-500" />
              <span className="text-sm font-semibold text-slate-700">{incident.time}</span>
            </div>
          </div>
          <div className="bg-slate-50 border border-slate-100 rounded-sm p-2">
            <p className="text-[10px] uppercase tracking-wider text-slate-400 mb-1">Responders</p>
            <div className="flex items-center gap-1">
              <Users size={12} className="text-slate-500" />
              <span className="text-sm font-semibold text-slate-700">{incident.responders}</span>
            </div>
          </div>
          <div className="bg-slate-50 border border-slate-100 rounded-sm p-2">
            <p className="text-[10px] uppercase tracking-wider text-slate-400 mb-1">Status</p>
            <StatusText status={incident.status} />
          </div>
        </div>

        {/* Incident Report */}
        <div className={`border rounded-sm p-3 ${severityBg[incident.priority] || "bg-slate-50 border-slate-200"}`}>
          <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mb-1.5">Incident Report</p>
          <p className="text-sm text-slate-700 leading-relaxed">{incident.message}</p>
        </div>

        {/* Duplicate alert */}
        {incident.isDuplicate && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded">
            <div className="flex items-center gap-1.5 mb-1">
              <TriangleAlert size={14} className="text-yellow-600" />
              <span className="text-sm font-semibold text-yellow-800">Duplicate Detection</span>
            </div>
            <p className="text-xs text-yellow-700">
              {incident.duplicateCount} other reports reference the same location.
            </p>
          </div>
        )}

        {/* AI Intelligence */}
        <div className="bg-blue-50 border border-blue-200 rounded p-3">
          <div className="flex items-center gap-1.5 mb-2">
            <Zap size={14} className="text-blue-600" />
            <span className="text-sm font-semibold text-blue-800">AI Intelligence</span>
          </div>
          <p className="text-xs text-blue-700 leading-relaxed">{aiSuggestion}</p>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          <div className="flex-1">
            <ActionButton
              label="Dispatch Unit"
              icon="Radio"
              onClick={() => onDispatch(incident.id)}
              variant="primary"
              disabled={incident.status === "dispatched" || incident.status === "resolved"}
            />
          </div>
          <div className="flex-1">
            <ActionButton
              label="Mark Resolved"
              icon="CheckCircle"
              onClick={() => onResolve(incident.id)}
              variant="success"
              disabled={incident.status === "resolved"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
