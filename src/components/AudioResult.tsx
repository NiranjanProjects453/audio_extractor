import { CheckCircle2, Download } from 'lucide-react';

interface AudioResultProps {
  audioUrl: string;
  fileName: string;
  format: string;
  onDownload: () => void;
}

export default function AudioResult({ audioUrl, fileName, format, onDownload }: AudioResultProps) {
  return (
    <div className="rounded-2xl border border-green-200 bg-green-50/60 p-5 sm:p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6 text-white" />
        </div>
        <div>
          <p className="font-semibold text-green-800">Audio extracted successfully</p>
          <p className="text-sm text-green-600">Your audio file is ready to play and download.</p>
        </div>
      </div>

      <audio
        src={audioUrl}
        controls
        className="w-full rounded-lg"
      />

      <button
        type="button"
        onClick={onDownload}
        className="mt-4 w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl
                   bg-green-600 text-white font-medium text-sm shadow-md shadow-green-500/20
                   hover:bg-green-700 hover:shadow-lg active:scale-[0.98] transition-all duration-200"
      >
        <Download className="w-4 h-4" />
        Download Audio ({format.toUpperCase()})
      </button>

      <p className="mt-3 text-center text-xs text-gray-400 truncate">
        {fileName}
      </p>
    </div>
  );
}
