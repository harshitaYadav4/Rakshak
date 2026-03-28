import { useState, useMemo, useCallback } from 'react';
import { INCIDENTS, PRIORITY_ORDER } from '../data/mockData';

export function useIncidentManager() {
  const [incidents, setIncidents] = useState(INCIDENTS);
  const [selectedId, setSelectedId] = useState(() => {
    const firstHigh = INCIDENTS.find(i => i.priority === "HIGH");
    return firstHigh ? firstHigh.id : INCIDENTS[0]?.id || null;
  });
  const [filterPriority, setFilterPriority] = useState("all");

  const sorted = useMemo(() => {
    let filtered = [...incidents];

    if (filterPriority !== "all") {
      filtered = filtered.filter(i => i.priority === filterPriority);
    }

    return filtered.sort((a, b) => {
      // Resolved always last
      if (a.status === "resolved" && b.status !== "resolved") return 1;
      if (b.status === "resolved" && a.status !== "resolved") return -1;
      // Then sort by priority
      return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    });
  }, [incidents, filterPriority]);

  const selected = useMemo(() => {
    return incidents.find(i => i.id === selectedId) || null;
  }, [incidents, selectedId]);

  const dispatch = useCallback((id) => {
    setIncidents(prev => prev.map(i =>
      i.id === id
        ? { ...i, status: "dispatched", responders: i.responders + 2 }
        : i
    ));
  }, []);

  const resolve = useCallback((id) => {
    setIncidents(prev => prev.map(i =>
      i.id === id ? { ...i, status: "resolved" } : i
    ));
  }, []);

  const stats = useMemo(() => {
    return {
      total: incidents.length,
      active: incidents.filter(i => i.status === "active").length,
      dispatched: incidents.filter(i => i.status === "dispatched").length,
      resolved: incidents.filter(i => i.status === "resolved").length,
      high: incidents.filter(i => i.priority === "HIGH").length,
      medium: incidents.filter(i => i.priority === "MEDIUM").length,
    };
  }, [incidents]);

  return {
    sorted,
    selected,
    selectedId,
    setSelectedId,
    dispatch,
    resolve,
    stats,
    filterPriority,
    setFilterPriority,
  };
}
