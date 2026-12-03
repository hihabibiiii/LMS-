import { AlertCircleIcon, CheckCircleIcon, XIcon } from "./Icons";

const TONE_STYLES = {
  error: "bg-[#e5484d]/10 border-[#e5484d]/25 text-[#f48b8e]",
  success: "bg-[#4cc38a]/10 border-[#4cc38a]/25 text-[#7ad9ab]",
  info: "bg-[#2563eb]/10 border-[#3b82f6]/25 text-[#93c5fd]",
};

export default function StatusBanner({ status, onDismiss, className = "" }) {
  if (!status?.message) return null;

  const tone = TONE_STYLES[status.type] || TONE_STYLES.info;
  const Icon = status.type === "success" ? CheckCircleIcon : AlertCircleIcon;

  return (
    <div
      role={status.type === "error" ? "alert" : "status"}
      className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-sm ${tone} ${className}`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <Icon className="w-4 h-4 shrink-0" />
        <span className="leading-5">{status.message}</span>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss message"
          className="rounded-md p-1 text-current opacity-70 hover:opacity-100 transition-opacity duration-150 ease-studio"
        >
          <XIcon className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
