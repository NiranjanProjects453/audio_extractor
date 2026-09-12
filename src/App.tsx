import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import VideoUploader from './components/VideoUploader';
import VideoPreview from './components/VideoPreview';
import FileInfo from './components/FileInfo';
import FormatSelector from './components/FormatSelector';
import ExtractButton from './components/ExtractButton';
import AudioResult from './components/AudioResult';
import { Loader2, AlertCircle } from 'lucide-react';
import type { AudioFormat, ExtractionStatus, VideoData } from './types';

export default function App() {
  const [video, setVideo] = useState<VideoData | null>(null);
  const [format, setFormat] = useState<AudioFormat>('mp3');
  const [status, setStatus] = useState<ExtractionStatus>('idle');
  const [progress, setProgress] = useState(0);
  const [extractedUrl, setExtractedUrl] = useState<string | null>(null);
  const [extractedName, setExtractedName] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Clean up object URLs when video changes or component unmounts
  useEffect(() => {
    return () => {
      if (video) URL.revokeObjectURL(video.url);
      if (extractedUrl) URL.revokeObjectURL(extractedUrl);
    };
  }, [video, extractedUrl]);

  const handleVideoSelected = useCallback(
    (newVideo: VideoData) => {
      if (video) URL.revokeObjectURL(video.url);
      if (extractedUrl) {
        URL.revokeObjectURL(extractedUrl);
        setExtractedUrl(null);
      }
      setStatus('idle');
      setProgress(0);
      setError(null);
      setVideo(newVideo);
    },
    [video, extractedUrl]
  );

  const handleReset = useCallback(() => {
    if (video) URL.revokeObjectURL(video.url);
    if (extractedUrl) URL.revokeObjectURL(extractedUrl);
    setVideo(null);
    setExtractedUrl(null);
    setExtractedName('');
    setStatus('idle');
    setProgress(0);
    setError(null);
  }, [video, extractedUrl]);

  // ---------------------------------------------------------------------------
  // handleExtractAudio — SIMULATED for now.
  //
  // Later this function will send the video to the Express backend using
  // fetch() and FormData. The backend will run ffmpeg (or similar) to extract
  // the audio, then return the audio file as a downloadable blob.
  //
  // The real version will look roughly like this:
  //
  //   const formData = new FormData();
  //   formData.append('video', video.file);
  //   formData.append('format', format);
  //
  //   const res = await fetch('http://localhost:3000/api/extract-audio', {
  //     method: 'POST',
  //     body: formData,
  //   });
  //   if (!res.ok) throw new Error('Extraction failed');
  //   const blob = await res.blob();
  //   const url = URL.createObjectURL(blob);
  //   setExtractedUrl(url);
  //
  // For now, we simulate the process with setTimeout so the UI can be tested.
  // ---------------------------------------------------------------------------
  const handleExtractAudio = useCallback(async () => {
    if (!video) return;

    setError(null);
    setExtractedUrl(null);
    setProgress(0);
    setStatus('uploading');

    // Simulate upload phase (0 → 30%)
    await new Promise<void>((resolve) => {
      const interval = setInterval(() => {
        setProgress((p) => {
          if (p >= 30) {
            clearInterval(interval);
            resolve();
            return p;
          }
          return p + 3;
        });
      }, 80);
    });

    // Simulate processing phase (30 → 100%)
    setStatus('processing');
    await new Promise<void>((resolve) => {
      const interval = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            clearInterval(interval);
            resolve();
            return p;
          }
          return p + 5;
        });
      }, 70);
    });

    // Simulate a "returned" audio file. In the real version, this will be
    // the blob returned by the backend. For now, we reuse the video URL so
    // the audio player has something to play.
    setExtractedName(video.name.replace(/\.[^.]+$/, '') + `_extracted.${format}`);
    setExtractedUrl(video.url);
    setStatus('done');
  }, [video, format]);

  const handleDownload = useCallback(() => {
    if (!extractedUrl) return;
    const a = document.createElement('a');
    a.href = extractedUrl;
    a.download = extractedName || `extracted.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }, [extractedUrl, extractedName, format]);

  const isBusy = status === 'uploading' || status === 'processing';

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="max-w-2xl mx-auto px-4 pb-16">
        <Header />

        {/* Upload area — always visible until a video is chosen */}
        {!video && (
          <VideoUploader onVideoSelected={handleVideoSelected} />
        )}

        {/* Main card — shown once a video is selected */}
        {video && (
          <div className="space-y-5">
            {/* Video preview */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
              <VideoPreview video={video} />
            </section>

            {/* File info */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
              <FileInfo video={video} />
            </section>

            {/* Format selector */}
            <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <FormatSelector
                selected={format}
                onChange={setFormat}
                disabled={isBusy}
              />
            </section>

            {/* Extract button */}
            <ExtractButton
              onClick={handleExtractAudio}
              disabled={!video}
              status={status}
            />

            {/* Progress bar */}
            {isBusy && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-center gap-3 mb-3">
                  <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
                  <span className="text-sm font-medium text-gray-600">
                    {status === 'uploading' ? 'Uploading video…' : 'Extracting audio…'}
                  </span>
                  <span className="ml-auto text-sm font-semibold text-blue-600">
                    {progress}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-sky-500 to-blue-600 rounded-full transition-all duration-200 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {/* Result */}
            {status === 'done' && extractedUrl && (
              <AudioResult
                audioUrl={extractedUrl}
                fileName={extractedName}
                format={format}
                onDownload={handleDownload}
              />
            )}

            {/* Reset / pick another video */}
            <button
              type="button"
              onClick={handleReset}
              disabled={isBusy}
              className="w-full text-center text-sm text-gray-500 hover:text-gray-700 disabled:opacity-40 transition-colors pt-2"
            >
              Choose a different video
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
