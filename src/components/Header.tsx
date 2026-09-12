import { Film } from 'lucide-react';

export default function Header() {
  return (
    <header className="text-center pt-12 pb-6 px-4">
      <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 shadow-lg shadow-blue-500/25">
        <Film className="w-8 h-8 text-white" strokeWidth={2} />
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
        Video to Audio
      </h1>
      <p className="mt-2 text-gray-500 text-sm sm:text-base max-w-md mx-auto">
        Upload a video and extract the audio track in your preferred format.
      </p>
    </header>
  );
}
