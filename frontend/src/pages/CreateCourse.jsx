import { useState } from "react";
import axios from "axios";
import AdminLayout from "../components/AdminLayout";
import StatusBanner from "../components/StatusBanner";
import { UploadIcon } from "../components/Icons";

function CreateCourse() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!title.trim() || !description.trim() || !price) {
      setStatus({ type: "error", message: "Title, description, and price are required" });
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("price", price);
      if (image) {
        formData.append("image", image);
      }

      await axios.post("http://localhost:8000/courses", formData);

      setStatus({ type: "success", message: "Course created and published to the catalog" });
      setTitle("");
      setDescription("");
      setPrice("");
      setImage(null);
    } catch {
      setStatus({ type: "error", message: "Could not create course. Verify fields and backend status." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AdminLayout
      title="New course"
      description="Create a course entry with pricing and a 16:9 cover image"
    >
      <form
        onSubmit={handleSubmit}
        className="max-w-xl bg-[#11141c] border border-[#eef0f5]/[0.08] rounded-2xl p-6 space-y-5"
      >
        <StatusBanner status={status} onDismiss={() => setStatus(null)} />

        <div className="space-y-1.5">
          <label htmlFor="course-title" className="block text-sm font-medium text-[#a3a9b8]">
            Title
          </label>
          <input
            id="course-title"
            type="text"
            placeholder="Python Fundamentals"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full h-10 px-3 rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.10] text-sm text-[#eef0f5] placeholder:text-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/25"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="course-description" className="block text-sm font-medium text-[#a3a9b8]">
            Description
          </label>
          <textarea
            id="course-description"
            rows={3}
            placeholder="Summarize what students will build and learn"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.10] text-sm text-[#eef0f5] placeholder:text-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/25 resize-y"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="course-price" className="block text-sm font-medium text-[#a3a9b8]">
            Price (INR)
          </label>
          <input
            id="course-price"
            type="number"
            min="0"
            placeholder="999"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full h-10 px-3 rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.10] font-mono text-sm tabular-nums text-[#eef0f5] placeholder:text-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/25"
          />
        </div>

        <div className="space-y-1.5">
          <span className="block text-sm font-medium text-[#a3a9b8]">Cover image</span>
          <label
            htmlFor="course-image"
            className="flex items-center justify-between gap-3 h-12 px-4 rounded-lg bg-[#07080d] border border-dashed border-[#eef0f5]/[0.16] hover:border-[#3b82f6]/60 cursor-pointer transition-colors duration-150 ease-studio"
          >
            <span className="inline-flex items-center gap-2.5 text-sm text-[#a3a9b8] truncate">
              <UploadIcon className="w-4 h-4 text-[#7a8296]" />
              {image ? image.name : "Choose an image file"}
            </span>
            <span className="font-mono text-xs text-[#7a8296] shrink-0">PNG, JPG, WebP</span>
          </label>
          <input
            id="course-image"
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
            {submitting ? "Creating..." : "Create course"}
          </button>
        </div>
      </form>
    </AdminLayout>
  );
}

export default CreateCourse;
