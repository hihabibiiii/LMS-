import { VideoIcon } from "./Icons";

function VideoPlayer({ video, title }) {
  if (!video) {
    return (
      <div className="aspect-video w-full rounded-xl bg-[#07080d] border border-[#eef0f5]/[0.08] flex flex-col items-center justify-center gap-3 p-6 text-center">
        <div className="w-11 h-11 rounded-lg bg-[#11141c] border border-[#eef0f5]/[0.08] flex items-center justify-center text-[#7a8296]">
          <VideoIcon className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-medium text-[#eef0f5]">No lesson selected</p>
          <p className="text-xs text-[#7a8296]">
            Choose a lesson from the syllabus to start playback
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-video w-full rounded-xl overflow-hidden bg-[#07080d] border border-[#eef0f5]/[0.08]">
      <iframe
        className="w-full h-full"
        src={video}
        title={title || "Course lesson video"}
        allowFullScreen
      />
    </div>
  );
}

export default VideoPlayer;
