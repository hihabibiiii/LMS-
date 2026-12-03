import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { deleteCourse, getCourses } from "../api/api";
import AdminLayout from "../components/AdminLayout";
import StatusBanner from "../components/StatusBanner";
import { EditIcon, PlusIcon, TrashIcon } from "../components/Icons";
import { formatInr } from "../utils/format";

function AdminCourses() {
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmId, setConfirmId] = useState(null);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    let active = true;
    getCourses()
      .then((data) => {
        if (active) {
          setCourses(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setStatus({ type: "error", message: "Failed to load courses" });
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteCourse(id);
      setCourses((prev) => prev.filter((c) => c.id !== id));
      setConfirmId(null);
      setStatus({ type: "success", message: "Course deleted" });
    } catch {
      setStatus({ type: "error", message: "Failed to delete course" });
    }
  };

  return (
    <AdminLayout
      title="Courses"
      description="Edit pricing, descriptions, and thumbnails or remove outdated courses"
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
      <StatusBanner status={status} onDismiss={() => setStatus(null)} />

      <div className="bg-[#11141c] border border-[#eef0f5]/[0.08] rounded-xl overflow-x-auto">
        {loading ? (
          <div className="p-8 text-sm text-[#7a8296]">Loading courses...</div>
        ) : courses.length === 0 ? (
          <div className="p-8 text-center space-y-2">
            <p className="text-sm font-medium text-[#eef0f5]">No courses found</p>
            <p className="text-xs text-[#7a8296]">Create a course to populate the catalog</p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#eef0f5]/[0.08] text-xs font-medium text-[#7a8296]">
                <th className="py-3 px-4 w-20">ID</th>
                <th className="py-3 px-4">Title</th>
                <th className="py-3 px-4 w-32">Price</th>
                <th className="py-3 px-4 text-right w-56">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eef0f5]/[0.06]">
              {courses.map((course) => (
                <tr
                  key={course.id}
                  className="hover:bg-[#1a1e28]/60 transition-colors duration-150 ease-studio"
                >
                  <td className="py-3.5 px-4 font-mono text-xs text-[#7a8296] tabular-nums">
                    {course.id}
                  </td>
                  <td className="py-3.5 px-4 text-sm font-medium text-[#eef0f5]">
                    {course.title}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-sm text-[#a3a9b8] tabular-nums">
                    {formatInr(course.price)}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => navigate(`/admin/edit-course/${course.id}`)}
                        className="h-8 px-3 rounded-lg bg-[#1a1e28] hover:bg-[#232836] border border-[#eef0f5]/[0.08] text-xs font-medium text-[#eef0f5] inline-flex items-center gap-1.5"
                      >
                        <EditIcon className="w-3.5 h-3.5 text-[#a3a9b8]" />
                        Edit
                      </button>

                      {confirmId === course.id ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleDelete(course.id)}
                            className="h-8 px-3 rounded-lg bg-[#e5484d]/15 hover:bg-[#e5484d]/25 border border-[#e5484d]/30 text-xs font-medium text-[#f48b8e]"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmId(null)}
                            className="h-8 px-2.5 rounded-lg text-xs font-medium text-[#7a8296] hover:text-[#eef0f5]"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmId(course.id)}
                          className="h-8 px-3 rounded-lg bg-[#1a1e28] hover:bg-[#e5484d]/10 border border-[#eef0f5]/[0.08] hover:border-[#e5484d]/30 text-xs font-medium text-[#a3a9b8] hover:text-[#f48b8e] inline-flex items-center gap-1.5 transition-colors duration-150 ease-studio"
                        >
                          <TrashIcon className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminLayout>
  );
}

export default AdminCourses;
