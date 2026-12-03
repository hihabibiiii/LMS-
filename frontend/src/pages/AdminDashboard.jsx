import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";
import StatusBanner from "../components/StatusBanner";
import { getAdminStats, getCourses } from "../api/api";
import { BookOpenIcon, LayersIcon, PlusIcon, UsersIcon } from "../components/Icons";
import { formatInr } from "../utils/format";

function AdminDashboard() {
  const [stats, setStats] = useState({
    total_users: 0,
    total_courses: 0,
    total_enrollments: 0,
  });
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    Promise.all([
      getAdminStats(),
      getCourses().catch(() => []),
    ])
      .then(([statsData, courseList]) => {
        if (!active) return;
        if (statsData) {
          setStats({
            total_users: statsData.total_users ?? 0,
            total_courses: statsData.total_courses ?? 0,
            total_enrollments: statsData.total_enrollments ?? 0,
          });
        }
        setCourses(Array.isArray(courseList) ? courseList : []);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError({ type: "error", message: "Unable to load platform metrics" });
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const statCards = [
    { label: "Students", value: stats.total_users, icon: UsersIcon },
    { label: "Courses", value: stats.total_courses, icon: BookOpenIcon },
    { label: "Enrollments", value: stats.total_enrollments, icon: LayersIcon },
  ];

  return (
    <AdminLayout
      title="Overview"
      description="Platform totals across registered students, published courses, and enrollments"
      actions={
        <Link
          to="/admin/create-course"
          className="h-9 px-4 rounded-lg bg-[#eef0f5] hover:bg-white text-[#0b0d14] text-sm font-medium inline-flex items-center gap-2 transition-[background-color,transform] duration-150 ease-studio active:scale-[0.98]"
        >
          <PlusIcon className="w-4 h-4" />
          New course
        </Link>
      }
    >
      <StatusBanner status={error} onDismiss={() => setError(null)} />

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4" aria-label="Platform metrics">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-[#11141c] border border-[#eef0f5]/[0.08] rounded-xl p-5 space-y-3"
            >
              <div className="flex items-center justify-between text-sm text-[#a3a9b8]">
                <span>{card.label}</span>
                <Icon className="w-4 h-4 text-[#7a8296]" />
              </div>
              <p className="text-3xl font-medium tracking-[-0.02em] text-[#eef0f5] tabular-nums leading-none">
                {loading ? "—" : card.value}
              </p>
            </div>
          );
        })}
      </section>

      <section className="bg-[#11141c] border border-[#eef0f5]/[0.08] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#eef0f5]/[0.08] flex items-center justify-between gap-4">
          <h2 className="text-base font-medium text-[#eef0f5]">Published courses</h2>
          <Link
            to="/admin/courses"
            className="text-xs font-medium text-[#60a5fa] hover:text-[#93c5fd]"
          >
            Manage all
          </Link>
        </div>

        {courses.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#7a8296]">
            {loading ? "Loading courses..." : "No courses created yet"}
          </div>
        ) : (
          <div className="divide-y divide-[#eef0f5]/[0.06]">
            {courses.slice(0, 6).map((course) => (
              <div
                key={course.id}
                className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-[#1a1e28]/50 transition-colors duration-150 ease-studio"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-xs text-[#7a8296] tabular-nums w-8 shrink-0">
                    #{course.id}
                  </span>
                  <span className="text-sm font-medium text-[#eef0f5] truncate">
                    {course.title}
                  </span>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="font-mono text-sm text-[#a3a9b8] tabular-nums">
                    {formatInr(course.price)}
                  </span>
                  <Link
                    to={`/admin/edit-course/${course.id}`}
                    className="h-8 px-3 rounded-lg bg-[#1a1e28] hover:bg-[#232836] border border-[#eef0f5]/[0.08] text-xs font-medium text-[#eef0f5] inline-flex items-center"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </AdminLayout>
  );
}

export default AdminDashboard;
