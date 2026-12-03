import { useEffect, useState } from "react";
import { createLesson, getCourses } from "../api/api";
import AdminLayout from "../components/AdminLayout";
import StatusBanner from "../components/StatusBanner";

function AddLesson() {
  const [courses, setCourses] = useState([]);
  const [courseId, setCourseId] = useState("");
  const [title, setTitle] = useState("");
  const [video, setVideo] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    let active = true;
    getCourses()
      .then((data) => {
        if (active && Array.isArray(data)) {
          setCourses(data);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!courseId || !title.trim() || !video.trim()) {
      setStatus({ type: "error", message: "Select a course and provide a title and video URL" });
      return;
    }

    setSubmitting(true);
    try {
      await createLesson({
        course_id: Number(courseId),
        title,
        video_url: video,
      });

      setStatus({ type: "success", message: "Lesson added to course syllabus" });
      setCourseId("");
      setTitle("");
      setVideo("");
    } catch {
      setStatus({ type: "error", message: "Failed to add lesson" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AdminLayout
      title="Add lesson"
      description="Attach a video lesson to an existing course syllabus"
    >
      <form
        onSubmit={handleSubmit}
        className="max-w-xl bg-[#11141c] border border-[#eef0f5]/[0.08] rounded-2xl p-6 space-y-5"
      >
        <StatusBanner status={status} onDismiss={() => setStatus(null)} />

        <div className="space-y-1.5">
          <label htmlFor="lesson-course" className="block text-sm font-medium text-[#a3a9b8]">
            Course
          </label>
          {courses.length > 0 ? (
            <select
              id="lesson-course"
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              className="w-full h-10 px-3 rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.10] text-sm text-[#eef0f5] focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/25"
            >
              <option value="">Select a course</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  #{course.id} — {course.title}
                </option>
              ))}
            </select>
          ) : (
            <input
              id="lesson-course"
              type="number"
              placeholder="Course ID"
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              className="w-full h-10 px-3 rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.10] font-mono text-sm tabular-nums text-[#eef0f5] placeholder:text-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/25"
            />
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="lesson-title" className="block text-sm font-medium text-[#a3a9b8]">
            Lesson title
          </label>
          <input
            id="lesson-title"
            type="text"
            placeholder="01. Setting up the environment"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full h-10 px-3 rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.10] text-sm text-[#eef0f5] placeholder:text-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/25"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="lesson-video" className="block text-sm font-medium text-[#a3a9b8]">
            Video embed URL
          </label>
          <input
            id="lesson-video"
            type="url"
            placeholder="https://www.youtube.com/embed/..."
            value={video}
            onChange={(e) => setVideo(e.target.value)}
            className="w-full h-10 px-3 rounded-lg bg-[#07080d] border border-[#eef0f5]/[0.10] font-mono text-sm text-[#eef0f5] placeholder:text-[#7a8296] focus:border-[#3b82f6] focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/25"
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="h-10 px-5 rounded-lg bg-[#eef0f5] hover:bg-white disabled:opacity-60 text-[#0b0d14] text-sm font-medium transition-[background-color,transform] duration-150 ease-studio active:scale-[0.98]"
          >
            {submitting ? "Adding..." : "Add lesson"}
          </button>
        </div>
      </form>
    </AdminLayout>
  );
}

export default AddLesson;
