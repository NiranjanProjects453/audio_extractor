import type { VideoData } from '../types';

interface VideoPreviewProps {
  video: VideoData;
}

export default function VideoPreview({ video }: VideoPreviewProps) {
  return (
    <div className="rounded-2xl overflow-hidden bg-black">
      <video
        src={video.url}
        controls
        className="w-full max-h-[360px] object-contain"
      />
    </div>
  );
}
