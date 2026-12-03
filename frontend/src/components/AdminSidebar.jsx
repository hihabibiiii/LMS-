import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  BookOpenIcon,
  BrandMark,
  ChevronLeftIcon,
  LayersIcon,
  LayoutGridIcon,
  LogOutIcon,
  PlusIcon,
  VideoIcon,
  XIcon,
} from "./Icons";
import { clearAuthStorage } from "../utils/format";

const NAV_GROUPS = [
  {
    label: "Workspace",
    items: [
      { label: "Overview", to: "/admin/dashboard", icon: LayoutGridIcon },
    ],
  },
  {
    label: "Curriculum",
    items: [
      { label: "Courses", to: "/admin/courses", icon: BookOpenIcon, matchPrefix: "/admin/edit-course" },
      { label: "New course", to: "/admin/create-course", icon: PlusIcon },
      { label: "Lessons", to: "/admin/lessons", icon: LayersIcon, matchPrefix: "/admin/edit-lesson" },
      { label: "Add lesson", to: "/admin/add-lesson", icon: VideoIcon },
    ],
  },
];

function AdminSidebar({ onNavigate, onCloseMobile }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleLogout = () => {
    clearAuthStorage();
    navigate("/login");
  };

  return (
    <aside className="w-64 h-full bg-[#07080d] border-r border-[#eef0f5]/[0.08] p-4 flex flex-col justify-between select-none">
      <div>
        <div className="h-10 px-2 flex items-center justify-between">
          <Link
            to="/admin/dashboard"
            onClick={onNavigate}
            className="inline-flex items-center gap-2.5 text-[#eef0f5] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
          >
            <BrandMark className="w-5 h-5" />
            <span className="text-[16px] font-medium tracking-[-0.01em] leading-none">
              Smart LMS
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] text-[#7a8296]">Studio</span>
            {onCloseMobile && (
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close sidebar"
                className="lg:hidden p-1 rounded-md text-[#7a8296] hover:text-[#eef0f5]"
              >
                <XIcon className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <nav className="mt-4" aria-label="Studio navigation">
          {NAV_GROUPS.map((group, groupIndex) => (
            <div key={group.label} className={groupIndex === 0 ? "mt-2" : "mt-6"}>
              <p className="px-3 mb-2 text-xs font-medium text-[#7a8296]">
                {group.label}
              </p>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    pathname === item.to ||
                    (item.matchPrefix && pathname.startsWith(item.matchPrefix));

                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={onNavigate}
                        className={`relative h-9 px-3 rounded-lg flex items-center gap-2.5 text-sm font-medium transition-colors duration-150 ease-studio focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] ${
                          isActive
                            ? "bg-[#1a1e28] text-[#eef0f5] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                            : "text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#11141c]"
                        }`}
                      >
                        {isActive && (
                          <span
                            className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r bg-[#3b82f6]"
                            aria-hidden="true"
                          />
                        )}
                        <Icon
                          className={`w-4 h-4 ${
                            isActive ? "text-[#60a5fa]" : "text-[#7a8296]"
                          }`}
                        />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="pt-4 border-t border-[#eef0f5]/[0.08] space-y-1">
        <Link
          to="/"
          onClick={onNavigate}
          className="h-9 px-3 rounded-lg flex items-center gap-2.5 text-sm font-medium text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#11141c] transition-colors duration-150 ease-studio"
        >
          <ChevronLeftIcon className="w-4 h-4 text-[#7a8296]" />
          <span>View catalog</span>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full h-9 px-3 rounded-lg flex items-center gap-2.5 text-sm font-medium text-[#a3a9b8] hover:text-[#f48b8e] hover:bg-[#e5484d]/10 transition-colors duration-150 ease-studio"
        >
          <LogOutIcon className="w-4 h-4 text-[#7a8296]" />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;
