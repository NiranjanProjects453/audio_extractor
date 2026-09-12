import { useCallback, useRef, useState } from 'react';
import { UploadCloud, FolderOpen } from 'lucide-react';
import type { VideoData } from '../types';

interface VideoUploaderProps {
  onVideoSelected: (video: VideoData) => void;
}

const ACCEPTED_TYPES = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime', 'video/x-matroska'];

export default function VideoUploader({ onVideoSelected }: VideoUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File) => {
      const isVideo = file.type.startsWith('video/') || ACCEPTED_TYPES.includes(file.type);
      if (!isVideo) {
        alert('Please select a valid video file.');
        return;
      }
      const url = URL.createObjectURL(file);
      onVideoSelected({ file, url, name: file.name, size: file.size });
    },
    [onVideoSelected]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleClick = () => inputRef.current?.click();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={handleClick}
      className={`
        relative cursor-pointer rounded-2xl border-2 border-dashed
        transition-all duration-300 px-6 py-12 sm:py-16 text-center
        ${
          isDragging
            ? 'border-blue-500 bg-blue-50 scale-[1.01]'
            : 'border-gray-300 bg-white hover:border-blue-400 hover:bg-blue-50/40'
        }
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept="video/*"
        className="hidden"
        onChange={handleChange}
      />

      <div className="flex flex-col items-center gap-3">
        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center transition-colors duration-300 ${
            isDragging ? 'bg-blue-500' : 'bg-gray-100'
          }`}
        >
          <UploadCloud
            className={`w-8 h-8 transition-colors duration-300 ${
              isDragging ? 'text-white' : 'text-gray-400'
            }`}
          />
        </div>
        <div>
          <p className="text-gray-700 font-semibold text-base sm:text-lg">
            Drag &amp; drop your video here
          </p>
          <p className="text-gray-400 text-sm mt-1">or</p>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleClick();
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
                     bg-gradient-to-r from-sky-500 to-blue-600 text-white font-medium text-sm
                     shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30
                     hover:from-sky-600 hover:to-blue-700 active:scale-95
                     transition-all duration-200"
        >
          <FolderOpen className="w-4 h-4" />
          Choose Video
        </button>
        <p className="text-gray-400 text-xs mt-1">MP4, WebM, MOV, MKV — up to 500MB</p>
      </div>
    </div>
  );
}
