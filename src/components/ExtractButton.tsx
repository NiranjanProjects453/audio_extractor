import { Loader2, Sparkles } from 'lucide-react';
import type { ExtractionStatus } from '../types';

interface ExtractButtonProps {
  onClick: () => void;
  disabled: boolean;
  status: ExtractionStatus;
}

export default function ExtractButton({ onClick, disabled, status }: ExtractButtonProps) {
  const isBusy = status === 'uploading' || status === 'processing';

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || isBusy}
      className={`
        w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-base
        transition-all duration-200
        ${
          disabled || isBusy
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:from-sky-600 hover:to-blue-700 active:scale-[0.98]'
        }
      `}
    >
      {isBusy ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          {status === 'uploading' ? 'Uploading…' : 'Extracting Audio…'}
        </>
      ) : (
        <>
          <Sparkles className="w-5 h-5" />
          Extract Audio
        </>
      )}
    </button>
  );
}
