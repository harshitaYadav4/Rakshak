export default function PriorityBadge({ priority, size = "default" }) {
  const base = "uppercase tracking-widest font-mono rounded-sm inline-flex items-center gap-1";
  const sizeClass = size === "sm" ? "text-[9px] px-1.5 py-0.5" : "text-[10px] px-2 py-0.5";

  const colorMap = {
    HIGH: "bg-red-600 text-white",
    MEDIUM: "bg-amber-500 text-white",
    LOW: "bg-green-700 text-white",
  };

  return (
    <span className={`${base} ${sizeClass} ${colorMap[priority] || colorMap.LOW}`}>
      {priority === "HIGH" && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white"></span>
        </span>
      )}
      {priority}
    </span>
  );
}
