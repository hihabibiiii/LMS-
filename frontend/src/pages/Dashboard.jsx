import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import CourseCard from "../components/CourseCard";
import { getMyCourses } from "../api/api";
import { ArrowRightIcon, BookOpenIcon } from "../components/Icons";

function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const userId = localStorage.getItem("user_id");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    let active = true;
    getMyCourses(userId)
      .then((data) => {
        if (active) {
          setCourses(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setCourses([]);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [navigate, userId]);

  return (
    <div className="min-h-screen bg-[#0b0d14] text-[#eef0f5]">
      <Navbar />

      <div className="border-b border-[#eef0f5]/[0.08] bg-[#07080d]/40">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#eef0f5]">
              My courses
            </h1>
            <p className="text-sm text-[#a3a9b8]">
              Pick up where you left off across your enrolled courses
            </p>
          </div>
          {!loading && (
            <span className="font-mono text-xs text-[#7a8296] tabular-nums">
              {courses.length} enrolled
            </span>
          )}
        </div>
      </div>

      <main className="max-w-[1440px] mx-auto px-6 lg:px-8 py-10">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-[#11141c] border border-[#eef0f5]/[0.08] rounded-xl p-1 space-y-4"
              >
                <div className="aspect-[16/9] rounded-lg bg-[#1a1e28]" />
                <div className="p-4 space-y-3">
                  <div className="h-5 w-2/3 rounded bg-[#1a1e28]" />
                  <div className="h-9 w-full rounded-lg bg-[#1a1e28]" />
                </div>
              </div>
            ))}
          </div>
        ) : courses.length === 0 ? (
          <div className="bg-[#11141c] border border-[#eef0f5]/[0.08] rounded-2xl p-10 max-w-md mx-auto text-center space-y-4">
            <div className="w-11 h-11 mx-auto rounded-lg bg-[#1a1e28] border border-[#eef0f5]/[0.08] flex items-center justify-center text-[#7a8296]">
              <BookOpenIcon className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-medium text-[#eef0f5]">No enrolled courses yet</h2>
              <p className="text-sm text-[#7a8296]">
                Preview opening lessons in the catalog and unlock any course to track progress here
              </p>
            </div>
            <Link
              to="/"
              className="h-9 px-4 rounded-lg bg-[#eef0f5] hover:bg-white text-[#0b0d14] text-sm font-medium inline-flex items-center gap-2 transition-[background-color,transform] duration-150 ease-studio active:scale-[0.98]"
            >
              Browse catalog
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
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

export default Dashboard;
