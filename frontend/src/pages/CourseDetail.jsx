import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  checkEnrollment,
  enrollCourse,
  getCourse,
  getCourseLessons,
  markLessonComplete,
  updateLastWatched,
} from "../api/api";
import Navbar from "../components/Navbar";
import StatusBanner from "../components/StatusBanner";
import VideoPlayer from "../components/VideoPlayer";
import {
  CheckCircleIcon,
  ChevronLeftIcon,
  LockIcon,
  PlayIcon,
} from "../components/Icons";
import { API_BASE, formatInr } from "../utils/format";

function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const userId = localStorage.getItem("user_id");
  const token = localStorage.getItem("token");

  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [completedIds, setCompletedIds] = useState(() => new Set());
  const [price, setPrice] = useState(0);
  const [purchased, setPurchased] = useState(false);
  const [loadedId, setLoadedId] = useState(null);
  const [status, setStatus] = useState(null);

  const loading = loadedId !== id;

  useEffect(() => {
    let active = true;

    Promise.all([
      getCourse(id).catch(() => null),
      getCourseLessons(id).catch(() => []),
      userId ? checkEnrollment(userId, id).catch(() => ({ purchased: false })) : Promise.resolve({ purchased: false }),
    ]).then(([courseData, lessonData, enrollmentData]) => {
      if (!active) return;
      setStatus(null);
      setActiveIndex(0);
      if (courseData) {
        setCourse(courseData);
        setPrice(courseData.price ?? 0);
      }
      setLessons(Array.isArray(lessonData) ? lessonData : []);
      setPurchased(Boolean(enrollmentData?.purchased));
      setLoadedId(id);
    });

    return () => {
      active = false;
    };
  }, [id, userId]);

  const activeLesson = lessons[activeIndex] || null;

  const handleComplete = async (lessonId) => {
    if (!userId) {
      setStatus({ type: "error", message: "Sign in to record lesson completion" });
      return;
    }

    try {
      await markLessonComplete({
        user_id: userId,
        lesson_id: lessonId,
      });
      setCompletedIds((prev) => {
        const next = new Set(prev);
        next.add(lessonId);
        return next;
      });
      setStatus({ type: "success", message: "Lesson marked complete" });
    } catch {
      setStatus({ type: "error", message: "Could not save lesson progress" });
    }
  };

  const handleLessonClick = async (lesson, index) => {
    if (!purchased && index !== 0) {
      setStatus({
        type: "info",
        message: "Unlock the full course to watch lessons beyond the free preview",
      });
      return;
    }

    setStatus(null);
    setActiveIndex(index);

    if (userId) {
      updateLastWatched({
        user_id: userId,
        lesson_id: lesson.id,
      }).catch(() => {});
    }
  };

  const handlePayment = async () => {
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/create-order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: price,
        }),
      });
      const order = await res.json();

      const options = {
        key: "rzp_test_SQz2aqKjJK8fAd",
        amount: order.amount,
        currency: "INR",
        order_id: order.id,
        name: course?.title || "Course Purchase",
        handler: async function (response) {
          const verifyRes = await fetch(`${API_BASE}/verify-payment`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });

          const data = await verifyRes.json();

          if (data.status === "success") {
            await enrollCourse(id, token);
            setPurchased(true);
            setStatus({
              type: "success",
              message: "Enrollment confirmed — all lessons are now unlocked",
            });
          } else {
            setStatus({ type: "error", message: "Payment verification failed" });
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch {
      setStatus({ type: "error", message: "Could not initiate checkout" });
    }
  };

  const formatIndex = (index) => String(index + 1).padStart(2, "0");

  return (
    <div className="min-h-screen bg-[#0b0d14] text-[#eef0f5] flex flex-col">
      <Navbar />

      <div className="max-w-[1440px] w-full mx-auto flex-1 flex flex-col lg:flex-row">
        {/* Video Stage */}
        <main className="flex-1 min-w-0 p-6 lg:p-8 space-y-6 order-1 lg:order-2">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7a8296] hover:text-[#eef0f5] transition-colors duration-150 ease-studio"
              >
                <ChevronLeftIcon className="w-3.5 h-3.5" />
                Catalog
              </Link>
              <h1 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#eef0f5]">
                {course?.title || (loading ? "Loading course" : "Course")}
              </h1>
              {course?.description && (
                <p className="text-sm text-[#a3a9b8] leading-6 max-w-2xl">
                  {course.description}
                </p>
              )}
            </div>

            <div className="shrink-0">
              {!purchased ? (
                <button
                  type="button"
                  onClick={handlePayment}
                  className="h-10 px-5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-[#eef0f5] text-sm font-medium tabular-nums shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-[background-color,transform] duration-150 ease-studio active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
                >
                  Unlock course · {formatInr(price)}
                </button>
              ) : (
                <span className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg bg-[#4cc38a]/10 border border-[#4cc38a]/25 text-xs font-medium text-[#7ad9ab]">
                  <CheckCircleIcon className="w-4 h-4 text-[#4cc38a]" />
                  Enrolled
                </span>
              )}
            </div>
          </div>

          <StatusBanner status={status} onDismiss={() => setStatus(null)} />

          <VideoPlayer video={activeLesson?.video_url} title={activeLesson?.title} />

          {activeLesson && (
            <div className="bg-[#11141c] border border-[#eef0f5]/[0.08] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs text-[#60a5fa] bg-[#2563eb]/15 border border-[#3b82f6]/25 px-2 py-1 rounded-md tabular-nums shrink-0">
                  {formatIndex(activeIndex)}
                </span>
                <p className="text-base font-medium text-[#eef0f5] truncate">
                  {activeLesson.title}
                </p>
              </div>

              {purchased && (
                <button
                  type="button"
                  onClick={() => handleComplete(activeLesson.id)}
                  disabled={completedIds.has(activeLesson.id)}
                  className={`h-9 px-4 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 transition-[background-color,border-color,transform] duration-150 ease-studio active:scale-[0.98] shrink-0 ${
                    completedIds.has(activeLesson.id)
                      ? "bg-[#4cc38a]/10 border border-[#4cc38a]/25 text-[#7ad9ab] cursor-default"
                      : "bg-[#1a1e28] hover:bg-[#232836] border border-[#eef0f5]/[0.10] text-[#eef0f5]"
                  }`}
                >
                  <CheckCircleIcon
                    className={`w-4 h-4 ${
                      completedIds.has(activeLesson.id) ? "text-[#4cc38a]" : "text-[#7a8296]"
                    }`}
                  />
                  {completedIds.has(activeLesson.id) ? "Completed" : "Mark complete"}
                </button>
              )}
            </div>
          )}
        </main>

        {/* Lesson Rail */}
        <aside className="w-full lg:w-80 shrink-0 bg-[#07080d] border-t lg:border-t-0 lg:border-r border-[#eef0f5]/[0.08] p-4 space-y-4 order-2 lg:order-1">
          <div className="flex items-center justify-between px-2 pt-1">
            <h2 className="text-sm font-medium text-[#eef0f5]">Course syllabus</h2>
            <span className="font-mono text-xs text-[#7a8296] tabular-nums">
              {lessons.length} {lessons.length === 1 ? "lesson" : "lessons"}
            </span>
          </div>

          {loading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((row) => (
                <div key={row} className="h-11 rounded-lg bg-[#11141c]" />
              ))}
            </div>
          ) : lessons.length === 0 ? (
            <p className="px-2 py-4 text-sm text-[#7a8296]">
              No lessons added to this course yet
            </p>
          ) : (
            <div className="space-y-1">
              {lessons.map((lesson, index) => {
                const isLocked = index !== 0 && !purchased;
                const isActive = index === activeIndex && !isLocked;
                const isDone = completedIds.has(lesson.id);

                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => handleLessonClick(lesson, index)}
                    className={`relative w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between gap-3 transition-colors duration-150 ease-studio focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] ${
                      isActive
                        ? "bg-[#1a1e28] text-[#eef0f5] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                        : isLocked
                          ? "text-[#7a8296] hover:bg-[#11141c]/60"
                          : "text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-[#11141c]"
                    }`}
                  >
                    {isActive && (
                      <span
                        className="absolute left-0 top-2 bottom-2 w-0.5 rounded-r bg-[#3b82f6]"
                        aria-hidden="true"
                      />
                    )}

                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          isActive ? "text-[#60a5fa]" : "text-[#7a8296]"
                        }`}
                      >
                        {formatIndex(index)}
                      </span>
                      <span className="text-sm font-medium truncate">{lesson.title}</span>
                    </div>

                    <span className="shrink-0 flex items-center gap-1.5">
                      {isLocked ? (
                        <LockIcon className="w-4 h-4 text-[#7a8296]" />
                      ) : isDone ? (
                        <CheckCircleIcon className="w-4 h-4 text-[#4cc38a]" />
                      ) : index === 0 && !purchased ? (
                        <span className="font-mono text-[11px] text-[#60a5fa]">Preview</span>
                      ) : isActive ? (
                        <PlayIcon className="w-3.5 h-3.5 text-[#60a5fa]" />
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

export default CourseDetail;
