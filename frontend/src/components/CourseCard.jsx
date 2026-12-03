import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProgress } from "../api/api";
import { API_BASE, formatInr } from "../utils/format";
import { ArrowRightIcon, CheckCircleIcon, VideoIcon } from "./Icons";

function CourseCard({ course }) {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [imgError, setImgError] = useState(false);

  const userId = localStorage.getItem("user_id");

  useEffect(() => {
    let active = true;
    if (!userId || !course?.id) {
      return;
    }

    getProgress(userId, course.id)
      .then((data) => {
        if (active && typeof data?.progress === "number") {
          setProgress(data.progress);
        }
      })
      .catch(() => {
        if (active) setProgress(0);
      });

    return () => {
      active = false;
    };
  }, [course?.id, userId]);

  const effectiveProgress = userId ? progress : 0;
  const isComplete = effectiveProgress === 100;
  const inProgress = effectiveProgress > 0 && effectiveProgress < 100;

  const ctaLabel = isComplete
    ? "Review course"
    : inProgress
      ? "Continue learning"
      : "Start course";

  const imageSrc = course?.image ? `${API_BASE}/${course.image}` : null;

  return (
    <article className="group bg-[#11141c] border border-[#eef0f5]/[0.08] hover:border-[#eef0f5]/[0.16] rounded-xl p-1 flex flex-col transition-colors duration-150 ease-studio">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#1a1e28]">
        {imageSrc && !imgError ? (
          <img
            src={imageSrc}
            alt={course.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#7a8296]">
            <VideoIcon className="w-6 h-6" />
          </div>
        )}

        {isComplete && (
          <span className="absolute top-2 right-2 inline-flex items-center gap-1.5 rounded-md bg-[#07080d]/90 border border-[#4cc38a]/30 px-2 py-1 text-xs font-medium text-[#7ad9ab]">
            <CheckCircleIcon className="w-3.5 h-3.5 text-[#4cc38a]" />
            Completed
          </span>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3 className="text-base font-medium text-[#eef0f5] leading-6 line-clamp-2">
            {course.title}
          </h3>
          <p className="mt-1.5 text-sm text-[#a3a9b8] leading-5 line-clamp-2">
            {course.description}
          </p>
        </div>

        <div className="space-y-3">
          {effectiveProgress > 0 && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#7a8296]">Progress</span>
                <span className="font-mono text-[#a3a9b8] tabular-nums">{effectiveProgress}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#1a1e28] overflow-hidden">
                <div
                  className={`h-full rounded-full transition-[width] duration-300 ease-studio ${
                    isComplete ? "bg-[#4cc38a]" : "bg-[#3b82f6]"
                  }`}
                  style={{ width: `${Math.min(100, Math.max(0, effectiveProgress))}%` }}
                />
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-[#eef0f5]/[0.06] flex items-center justify-between gap-3">
            <span className="font-mono text-sm font-medium text-[#eef0f5] tabular-nums">
              {formatInr(course.price)}
            </span>

            <button
              type="button"
              onClick={() => navigate(`/course/${course.id}`)}
              className={`h-9 px-3.5 rounded-lg inline-flex items-center justify-center gap-2 text-sm font-medium transition-[background-color,border-color,transform] duration-150 ease-studio active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] ${
                inProgress
                  ? "bg-[#2563eb] hover:bg-[#1d4ed8] text-[#eef0f5] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
                  : "bg-[#1a1e28] hover:bg-[#232836] border border-[#eef0f5]/[0.10] text-[#eef0f5]"
              }`}
            >
              {ctaLabel}
              <ArrowRightIcon className="w-3.5 h-3.5 text-current opacity-80" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default CourseCard;
