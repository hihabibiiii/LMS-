import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getCourses } from "../api/api";
import AdminLayout from "../components/AdminLayout";
import StatusBanner from "../components/StatusBanner";
import { UploadIcon } from "../components/Icons";
import { API_BASE } from "../utils/format";

function EditCourse() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
  });
  const [image, setImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    let active = true;
    getCourses()
      .then((data) => {
        if (!active || !Array.isArray(data)) return;
        const course = data.find((c) => String(c.id) === String(id));
        if (course) {
          setForm({
            title: course.title || "",
            description: course.description || "",
            price: course.price ?? "",
          });
        }
      })
      .catch(() => {
        if (active) {
          setStatus({ type: "error", message: "Unable to load course details" });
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
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("description", form.description);
      formData.append("price", form.price);

      if (image) {
        formData.append("image", image);
      }

      const res = await fetch(`${API_BASE}/courses/${id}`, {
        method: "PUT",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Update failed");
      }

      navigate("/admin/courses");
    } catch {
      setStatus({ type: "error", message: "Failed to update course" });
      setSubmitting(false);
    }
  };

  return (
    <AdminLayout
      title="Edit course"
      description="Update course metadata, pricing, or replace the cover image"
    >
      <form
        onSubmit={handleSubmit}
        className="max-w-xl bg-[#11141c] border border-[#eef0f5]/[0.08] rounded-2xl p-6 space-y-5"
      >
        <StatusBanner status={status} onDismiss={() => setStatus(null)} />

        <div className="space-y-1.5">
          <label htmlFor="edit-course-title" className="block text-sm font-medium text-[#a3a9b8]">
            Title
          </label>
          <input
            id="edit-course-title"
            type="text"
            placeholder="Course title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full h-10 px-3 rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.10] text-sm text-[#eef0f5] placeholder:text-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/25"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="edit-course-description" className="block text-sm font-medium text-[#a3a9b8]">
            Description
          </label>
          <textarea
            id="edit-course-description"
            rows={4}
            placeholder="Course description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full p-3 rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.10] text-sm text-[#eef0f5] placeholder:text-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/25 resize-y"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="edit-course-price" className="block text-sm font-medium text-[#a3a9b8]">
            Price (INR)
          </label>
          <input
            id="edit-course-price"
            type="number"
            min="0"
            placeholder="999"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="w-full h-10 px-3 rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.10] font-mono text-sm tabular-nums text-[#eef0f5] placeholder:text-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/25"
          />
        </div>

        <div className="space-y-1.5">
          <span className="block text-sm font-medium text-[#a3a9b8]">Replace cover image (optional)</span>
          <label
            htmlFor="edit-course-image"
            className="flex items-center justify-between gap-3 h-12 px-4 rounded-lg bg-[#07080d] border border-dashed border-[#eef0f5]/[0.16] hover:border-[#3b82f6]/60 cursor-pointer transition-colors duration-150 ease-studio"
          >
            <span className="inline-flex items-center gap-2.5 text-sm text-[#a3a9b8] truncate">
              <UploadIcon className="w-4 h-4 text-[#7a8296]" />
              {image ? image.name : "Choose a new image"}
            </span>
            <span className="font-mono text-xs text-[#7a8296] shrink-0">PNG, JPG, WebP</span>
          </label>
          <input
            id="edit-course-image"
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
            className="sr-only"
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
            to="/admin/courses"
            className="h-10 px-4 rounded-lg bg-[#1a1e28] hover:bg-[#232836] border border-[#eef0f5]/[0.08] text-sm font-medium text-[#a3a9b8] hover:text-[#eef0f5] inline-flex items-center"
          >
            Cancel
          </Link>
        </div>
      </form>
    </AdminLayout>
  );
}

export default EditCourse;
