import { FileVideo, Hash } from 'lucide-react';
import type { VideoData } from '../types';

interface FileInfoProps {
  video: VideoData;
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

export default function FileInfo({ video }: FileInfoProps) {
  return (
    <div className="rounded-xl bg-gray-50 border border-gray-100 divide-y divide-gray-100">
      <div className="flex items-center gap-3 px-4 py-3">
        <FileVideo className="w-5 h-5 text-gray-400 shrink-0" />
        <span className="text-sm text-gray-500">File name</span>
        <span className="ml-auto text-sm font-medium text-gray-800 truncate max-w-[60%]">
          {video.name}
        </span>
      </div>
      <div className="flex items-center gap-3 px-4 py-3">
        <Hash className="w-5 h-5 text-gray-400 shrink-0" />
        <span className="text-sm text-gray-500">File size</span>
        <span className="ml-auto text-sm font-medium text-gray-800">
          {formatBytes(video.size)}
        </span>
      </div>
    </div>
  );
}
