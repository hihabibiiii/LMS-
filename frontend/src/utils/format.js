export const API_BASE = "http://127.0.0.1:8000";

export function formatInr(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) {
    return "Free";
  }
  return `₹${new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(num)}`;
}

export function getStoredIsAdmin() {
  const raw = localStorage.getItem("is_admin");
  if (!raw) return false;
  if (raw === "true" || raw === "1") return true;
  try {
    const parsed = JSON.parse(raw);
    return parsed === true || parsed === 1 || parsed === "1";
  } catch {
    return false;
  }
}

export function clearAuthStorage() {
  localStorage.removeItem("token");
  localStorage.removeItem("user_id");
  localStorage.removeItem("is_admin");
}
