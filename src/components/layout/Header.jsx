import { useState, useEffect } from 'react';
import { Radio } from 'lucide-react';

export default function Header({ stats }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (d) => {
    return d.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  };

  return (
    <div className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between flex-shrink-0">
      {/* Left side */}
      <div>
        <h1 className="font-semibold text-slate-900 text-base leading-tight">
          Disaster Management Command Center
        </h1>
        <p className="text-xs text-slate-500">Real-time Emergency Response Coordination</p>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-5">
        {/* Active count */}
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          <span className="text-sm font-semibold text-red-600">{stats.active} Active</span>
        </div>

        {/* Dispatched count */}
        <div className="flex items-center gap-1.5">
          <Radio size={14} className="text-blue-600 animate-pulse" />
          <span className="text-sm font-semibold text-blue-600">{stats.dispatched} Dispatched</span>
        </div>

        {/* Live clock */}
        <div className="text-xs font-mono text-slate-500 tabular-nums">
          {formatTime(time)}
        </div>
      </div>
    </div>
  );
}
