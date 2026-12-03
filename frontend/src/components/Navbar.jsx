import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { BrandMark, LogOutIcon, MenuIcon, XIcon } from "./Icons";
import { clearAuthStorage, getStoredIsAdmin } from "../utils/format";

function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const token = localStorage.getItem("token");
  const isAdmin = getStoredIsAdmin();

  const handleLogout = () => {
    clearAuthStorage();
    setMobileOpen(false);
    navigate("/login");
  };

  const navItems = [
    { label: "Catalog", to: "/", active: pathname === "/" || pathname.startsWith("/course/") },
    ...(token ? [{ label: "My courses", to: "/dashboard", active: pathname === "/dashboard" }] : []),
    ...(token && isAdmin
      ? [{ label: "Studio", to: "/admin/dashboard", active: pathname.startsWith("/admin") }]
      : []),
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#07080d]/95 backdrop-blur-sm border-b border-[#eef0f5]/[0.08]">
      <div className="max-w-[1440px] mx-auto h-16 px-6 lg:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-[#eef0f5] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
          >
            <BrandMark className="w-6 h-6" />
            <span className="text-[17px] font-medium tracking-[-0.01em] leading-none">
              Smart LMS
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`relative h-9 px-3 rounded-lg inline-flex items-center gap-2 text-sm font-medium transition-colors duration-150 ease-studio focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] ${
                  item.active
                    ? "text-[#eef0f5] bg-[#1a1e28] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    : "text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#11141c]"
                }`}
              >
                {item.active && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" aria-hidden="true" />
                )}
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-3">
          {!token ? (
            <>
              <Link
                to="/login"
                className="h-9 px-3 inline-flex items-center text-sm font-medium text-[#a3a9b8] hover:text-[#eef0f5] rounded-lg transition-colors duration-150 ease-studio focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="h-9 px-4 inline-flex items-center justify-center rounded-lg bg-[#eef0f5] hover:bg-white text-[#0b0d14] text-sm font-medium transition-[background-color,transform] duration-150 ease-studio active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
              >
                Get started
              </Link>
            </>
          ) : (
            <button
              type="button"
              onClick={handleLogout}
              className="h-9 px-3.5 inline-flex items-center gap-2 rounded-lg bg-[#1a1e28] border border-[#eef0f5]/[0.08] hover:border-[#eef0f5]/[0.16] text-sm font-medium text-[#a3a9b8] hover:text-[#eef0f5] transition-[color,border-color,transform] duration-150 ease-studio active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
            >
              <LogOutIcon className="w-4 h-4 text-[#7a8296]" />
              Sign out
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="md:hidden h-9 w-9 inline-flex items-center justify-center rounded-lg bg-[#11141c] border border-[#eef0f5]/[0.08] text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150 ease-studio"
        >
          {mobileOpen ? <XIcon className="w-4 h-4" /> : <MenuIcon className="w-4 h-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#eef0f5]/[0.08] bg-[#07080d] px-6 py-4 space-y-2">
          <nav className="space-y-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`h-9 px-3 rounded-lg flex items-center gap-2 text-sm font-medium ${
                  item.active
                    ? "text-[#eef0f5] bg-[#1a1e28]"
                    : "text-[#a3a9b8] hover:text-[#eef0f5]"
                }`}
              >
                {item.active && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" aria-hidden="true" />
                )}
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#eef0f5]/[0.08] flex flex-col gap-2">
            {!token ? (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="h-9 px-3 rounded-lg flex items-center justify-center border border-[#eef0f5]/[0.08] text-sm font-medium text-[#eef0f5]"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="h-9 px-4 rounded-lg flex items-center justify-center bg-[#eef0f5] text-[#0b0d14] text-sm font-medium"
                >
                  Get started
                </Link>
              </>
            ) : (
              <button
                type="button"
                onClick={handleLogout}
                className="h-9 px-3 rounded-lg flex items-center justify-center gap-2 bg-[#1a1e28] border border-[#eef0f5]/[0.08] text-sm font-medium text-[#a3a9b8]"
              >
                <LogOutIcon className="w-4 h-4" />
                Sign out
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
