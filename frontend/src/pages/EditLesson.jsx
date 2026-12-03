import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getAllLessons, updateLesson } from "../api/api";
import AdminLayout from "../components/AdminLayout";
import StatusBanner from "../components/StatusBanner";

function EditLesson() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    video_url: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    let active = true;
    getAllLessons()
      .then((data) => {
        if (!active || !Array.isArray(data)) return;
        const lesson = data.find((l) => String(l.id) === String(id));
        if (lesson) {
          setForm(lesson);
        }
      })
      .catch(() => {
        if (active) {
          setStatus({ type: "error", message: "Unable to load lesson details" });
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    setSubmitting(true);

    try {
      await updateLesson(id, form);
      navigate("/admin/lessons");
    } catch {
      setStatus({ type: "error", message: "Failed to update lesson" });
      setSubmitting(false);
    }
  };

  return (
    <AdminLayout
      title="Edit lesson"
      description="Update the lesson title or video embed URL"
    >
      <form
        onSubmit={handleSubmit}
        className="max-w-xl bg-[#11141c] border border-[#eef0f5]/[0.08] rounded-2xl p-6 space-y-5"
      >
        <StatusBanner status={status} onDismiss={() => setStatus(null)} />

        <div className="space-y-1.5">
          <label htmlFor="edit-lesson-title" className="block text-sm font-medium text-[#a3a9b8]">
            Lesson title
          </label>
          <input
            id="edit-lesson-title"
            type="text"
            placeholder="Lesson title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full h-10 px-3 rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.10] text-sm text-[#eef0f5] placeholder:text-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/25"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="edit-lesson-video" className="block text-sm font-medium text-[#a3a9b8]">
            Video embed URL
          </label>
          <input
            id="edit-lesson-video"
            type="url"
            placeholder="https://www.youtube.com/embed/..."
            value={form.video_url}
            onChange={(e) => setForm({ ...form, video_url: e.target.value })}
            className="w-full h-10 px-3 rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.10] font-mono text-sm text-[#eef0f5] placeholder:text-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/25"
          />
        </div>

        <div className="pt-2 flex items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="h-10 px-5 rounded-lg bg-[#eef0f5] hover:bg-white disabled:opacity-60 text-[#0b0d14] text-sm font-medium transition-[background-color,transform] duration-150 ease-studio active:scale-[0.98]"
          >
            {submitting ? "Saving..." : "Save changes"}
          </button>
          <Link
            to="/admin/lessons"
            className="h-10 px-4 rounded-lg bg-[#1a1e28] hover:bg-[#232836] border border-[#eef0f5]/[0.08] text-sm font-medium text-[#a3a9b8] hover:text-[#eef0f5] inline-flex items-center"
          >
            Cancel
          </Link>
        </div>
      </form>
    </AdminLayout>
  );
}

export default EditLesson;
