import * as LucideIcons from 'lucide-react';

export default function ActionButton({ label, icon, onClick, variant = "primary", disabled = false, small = false }) {
  const Icon = icon ? LucideIcons[icon] : null;

  const baseClass = "inline-flex items-center justify-center gap-1.5 font-semibold rounded transition-all active:scale-95 select-none";
  const sizeClass = small ? "text-xs px-2.5 py-1.5" : "text-sm px-4 py-2";

  const variants = {
    primary: "bg-gov-blue text-white hover:bg-blue-800",
    success: "bg-green-700 text-white hover:bg-green-800",
    danger: "bg-red-600 text-white hover:bg-red-700",
    ghost: "border border-slate-300 text-slate-700 hover:bg-slate-50",
  };

  const disabledClass = disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer";

  return (
    <button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`${baseClass} ${sizeClass} ${variants[variant] || variants.primary} ${disabledClass}`}
    >
      {Icon && <Icon size={14} />}
      {label}
    </button>
  );
}
