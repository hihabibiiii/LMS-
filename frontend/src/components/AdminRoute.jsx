import { Navigate } from "react-router-dom";
import { getStoredIsAdmin } from "../utils/format";

function AdminRoute({ children }) {
  const token = localStorage.getItem("token");
  const isAdmin = getStoredIsAdmin();

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (!isAdmin) {
    return <Navigate to="/dashboard" />;
  }

  return children;
}

export default AdminRoute;
