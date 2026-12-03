import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/api";
import Navbar from "../components/Navbar";
import StatusBanner from "../components/StatusBanner";
import { BrandMark } from "../components/Icons";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!form.email.trim() || !form.password) {
      setStatus({ type: "error", message: "Enter both your email and password" });
      return;
    }

    setSubmitting(true);
    try {
      const res = await loginUser(form);

      if (res.detail) {
        setStatus({ type: "error", message: res.detail });
        setSubmitting(false);
        return;
      }

      localStorage.setItem("token", res.access_token);
      localStorage.setItem("user_id", res.user_id);
      localStorage.setItem("is_admin", JSON.stringify(res.is_admin));

      if (res.is_admin === true || res.is_admin === 1 || res.is_admin === "1") {
        navigate("/admin/dashboard");
      } else {
        navigate("/dashboard");
      }
    } catch {
      setStatus({ type: "error", message: "Sign in failed. Verify your credentials and try again." });
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0d14] text-[#eef0f5] flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-[#11141c] border border-[#eef0f5]/[0.08] rounded-2xl p-6 sm:p-8 space-y-6 animate-studio-enter"
        >
          <div className="space-y-2">
            <BrandMark className="w-6 h-6" />
            <h1 className="text-2xl font-medium tracking-[-0.02em] text-[#eef0f5]">
              Sign in to Smart LMS
            </h1>
            <p className="text-sm text-[#a3a9b8]">
              Continue watching your courses and track lesson progress
            </p>
          </div>

          <StatusBanner status={status} onDismiss={() => setStatus(null)} />

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="login-email" className="block text-sm font-medium text-[#a3a9b8]">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full h-10 px-3 rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.10] text-sm text-[#eef0f5] placeholder:text-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/25 transition-colors duration-150 ease-studio"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="login-password" className="block text-sm font-medium text-[#a3a9b8]">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full h-10 px-3 rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.10] text-sm text-[#eef0f5] placeholder:text-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/25 transition-colors duration-150 ease-studio"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full h-10 rounded-lg bg-[#eef0f5] hover:bg-white disabled:opacity-60 text-[#0b0d14] text-sm font-medium transition-[background-color,transform] duration-150 ease-studio active:scale-[0.98]"
          >
            {submitting ? "Signing in..." : "Sign in"}
          </button>

          <p className="text-center text-sm text-[#a3a9b8]">
            New to Smart LMS?{" "}
            <Link to="/register" className="text-[#60a5fa] hover:text-[#93c5fd] font-medium">
              Create an account
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
}

export default Login;
