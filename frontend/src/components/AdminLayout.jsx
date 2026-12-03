import { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import { BrandMark, MenuIcon } from "./Icons";

function AdminLayout({ title, description, actions, children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0b0d14] text-[#eef0f5] flex">
      <div className="hidden lg:block shrink-0 sticky top-0 h-screen">
        <AdminSidebar />
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">
            <AdminSidebar
              onNavigate={() => setMobileOpen(false)}
              onCloseMobile={() => setMobileOpen(false)}
            />
          </div>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <div className="lg:hidden h-14 px-4 bg-[#07080d] border-b border-[#eef0f5]/[0.08] flex items-center justify-between">
          <div className="inline-flex items-center gap-2">
            <BrandMark className="w-5 h-5" />
            <span className="text-sm font-medium text-[#eef0f5]">Smart LMS Studio</span>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open studio navigation"
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg bg-[#11141c] border border-[#eef0f5]/[0.08] text-[#a3a9b8]"
          >
            <MenuIcon className="w-4 h-4" />
          </button>
        </div>

        <main className="flex-1 w-full max-w-[1200px] px-6 lg:px-8 py-8 space-y-8">
          <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-[#eef0f5]/[0.08] pb-6">
            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#eef0f5]">
                {title}
              </h1>
              {description && (
                <p className="text-sm text-[#a3a9b8]">{description}</p>
              )}
            </div>
            {actions && <div className="shrink-0 flex items-center gap-3">{actions}</div>}
          </header>

          {children}
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
