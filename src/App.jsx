import { useState } from 'react';
import 'leaflet/dist/leaflet.css';
import './styles/map.css';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import SOSFeed from './components/dashboard/SOSFeed';
import MapView from './components/dashboard/MapView';
import ActionCenter from './components/dashboard/ActionCenter';
import AnalyticsPanel from './components/dashboard/AnalyticsPanel';
import { useIncidentManager } from './hooks/useIncidentManager';
import { INCIDENTS } from './data/mockData';
import { Map, Radio, Settings, Construction } from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState("feed");
  const {
    sorted,
    selected,
    selectedId,
    setSelectedId,
    dispatch,
    resolve,
    stats,
    filterPriority,
    setFilterPriority,
  } = useIncidentManager();

  return (
    <div className="h-screen w-screen overflow-hidden flex bg-bg-slate">
      {/* Sidebar */}
      <Sidebar activeView={activeView} setActiveView={setActiveView} />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header stats={stats} />

        {/* Content area */}
        <div className="flex-1 overflow-hidden">
          {activeView === "feed" && (
            <div className="flex h-full">
              <SOSFeed
                incidents={sorted}
                selectedId={selectedId}
                onSelect={setSelectedId}
                filterPriority={filterPriority}
                setFilterPriority={setFilterPriority}
              />
              <MapView
                incidents={INCIDENTS}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />
              <ActionCenter
                incident={selected}
                onDispatch={dispatch}
                onResolve={resolve}
              />
            </div>
          )}

          {activeView === "map" && (
            <div className="h-full">
              <MapView
                incidents={INCIDENTS}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />
            </div>
          )}

          {activeView === "analytics" && (
            <AnalyticsPanel incidents={INCIDENTS} />
          )}

          {(activeView === "comms" || activeView === "settings") && (
            <div className="h-full flex flex-col items-center justify-center text-slate-400">
              {activeView === "comms" ? (
                <Radio size={48} className="mb-4 text-slate-300" />
              ) : (
                <Settings size={48} className="mb-4 text-slate-300" />
              )}
              <p className="text-lg font-semibold text-slate-500">Coming Soon</p>
              <p className="text-sm text-slate-400 mt-1">This module is under development</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
