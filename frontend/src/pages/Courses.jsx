import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCourses } from "../api/api";
import CourseCard from "../components/CourseCard";
import Navbar from "../components/Navbar";
import StatusBanner from "../components/StatusBanner";
import { ArrowRightIcon, BookOpenIcon, PlayIcon, VideoIcon } from "../components/Icons";
import { API_BASE, formatInr } from "../utils/format";

function Courses() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [heroImgError, setHeroImgError] = useState(false);

  const token = localStorage.getItem("token");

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
          setError({ type: "error", message: "Unable to load courses right now. Check that the backend server is running." });
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const featured = courses[0] || null;
  const featuredImg = featured?.image ? `${API_BASE}/${featured.image}` : null;

  return (
    <div className="min-h-screen bg-[#0b0d14] text-[#eef0f5]">
      <Navbar />

      {/* Hero */}
      <section className="border-b border-[#eef0f5]/[0.08] bg-[#07080d]/50">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center animate-studio-enter">
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-[-0.03em] leading-[1.06] text-[#eef0f5] max-w-2xl">
              Structured video courses, studied at your pace
            </h1>

            <p className="text-base sm:text-lg text-[#a3a9b8] leading-7 max-w-[34rem]">
              Preview the opening lesson free, unlock full syllabus access with instant checkout, and track every completed module
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#catalog"
                className="h-11 px-5 rounded-lg bg-[#eef0f5] hover:bg-white text-[#0b0d14] text-sm font-medium inline-flex items-center gap-2 transition-[background-color,transform] duration-150 ease-studio active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
              >
                Browse courses
                <ArrowRightIcon className="w-4 h-4" />
              </a>

              <Link
                to={token ? "/dashboard" : "/login"}
                className="h-11 px-5 rounded-lg bg-[#1a1e28] hover:bg-[#232836] border border-[#eef0f5]/[0.10] text-[#eef0f5] text-sm font-medium inline-flex items-center gap-2 transition-[background-color,border-color,transform] duration-150 ease-studio active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]"
              >
                {token ? "My courses" : "Sign in"}
              </Link>
            </div>
          </div>

          {/* Product-native preview moment */}
          <div className="lg:col-span-5">
            {loading ? (
              <div className="bg-[#11141c] border border-[#eef0f5]/[0.08] rounded-2xl p-4 space-y-4">
                <div className="aspect-[16/9] rounded-xl bg-[#1a1e28]" />
                <div className="h-5 w-2/3 rounded bg-[#1a1e28]" />
                <div className="h-4 w-full rounded bg-[#1a1e28]" />
              </div>
            ) : featured ? (
              <div className="bg-[#11141c] border border-[#eef0f5]/[0.08] rounded-2xl p-3 space-y-3">
                <div className="flex items-center justify-between px-1 pt-0.5 text-xs">
                  <span className="inline-flex items-center gap-2 text-[#a3a9b8]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" aria-hidden="true" />
                    Featured preview
                  </span>
                  <span className="font-mono text-[#7a8296]">Lesson 01 free</span>
                </div>

                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#07080d] border border-[#eef0f5]/[0.06]">
                  {featuredImg && !heroImgError ? (
                    <img
                      src={featuredImg}
                      alt={featured.title}
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#7a8296]">
                      <VideoIcon className="w-7 h-7" />
                    </div>
                  )}
                </div>

                <div className="px-1 pb-1 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="text-base font-medium text-[#eef0f5] truncate">
                      {featured.title}
                    </h2>
                    <p className="font-mono text-xs text-[#a3a9b8] tabular-nums mt-0.5">
                      {formatInr(featured.price)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate(`/course/${featured.id}`)}
                    className="shrink-0 h-9 px-3.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-[#eef0f5] text-sm font-medium inline-flex items-center gap-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-[background-color,transform] duration-150 ease-studio active:scale-[0.98]"
                  >
                    <PlayIcon className="w-3.5 h-3.5" />
                    Preview
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-[#11141c] border border-[#eef0f5]/[0.08] rounded-2xl p-8 text-center space-y-3">
                <div className="w-10 h-10 mx-auto rounded-lg bg-[#1a1e28] border border-[#eef0f5]/[0.08] flex items-center justify-center text-[#7a8296]">
                  <BookOpenIcon className="w-5 h-5" />
                </div>
                <p className="text-sm font-medium text-[#eef0f5]">Catalog ready</p>
                <p className="text-xs text-[#7a8296]">
                  Published courses will appear here with an instant lesson preview
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Catalog */}
      <main id="catalog" className="max-w-[1440px] mx-auto px-6 lg:px-8 py-12 lg:py-16 space-y-8">
        <div className="flex items-baseline justify-between gap-4 border-b border-[#eef0f5]/[0.08] pb-4">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#eef0f5]">
            Course catalog
          </h2>
          {!loading && (
            <span className="font-mono text-xs text-[#7a8296] tabular-nums">
              {courses.length} {courses.length === 1 ? "course" : "courses"}
            </span>
          )}
        </div>

        <StatusBanner status={error} onDismiss={() => setError(null)} />

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-[#11141c] border border-[#eef0f5]/[0.08] rounded-xl p-1 space-y-4"
              >
                <div className="aspect-[16/9] rounded-lg bg-[#1a1e28]" />
                <div className="p-4 space-y-3">
                  <div className="h-5 w-3/4 rounded bg-[#1a1e28]" />
                  <div className="h-4 w-full rounded bg-[#1a1e28]" />
                  <div className="h-9 w-full rounded-lg bg-[#1a1e28]" />
                </div>
              </div>
            ))}
          </div>
        ) : courses.length === 0 ? (
          <div className="bg-[#11141c] border border-[#eef0f5]/[0.08] rounded-xl p-12 text-center space-y-2">
            <p className="text-base font-medium text-[#eef0f5]">No courses published yet</p>
            <p className="text-sm text-[#7a8296]">
              Check back shortly or sign in to an instructor account to publish your first course
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Courses;
