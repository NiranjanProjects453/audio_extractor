import { Music } from 'lucide-react';
import type { AudioFormat } from '../types';

interface FormatSelectorProps {
  selected: AudioFormat;
  onChange: (format: AudioFormat) => void;
  disabled?: boolean;
}

const FORMATS: { value: AudioFormat; label: string; desc: string }[] = [
  { value: 'mp3', label: 'MP3', desc: 'Most compatible' },
  { value: 'wav', label: 'WAV', desc: 'Uncompressed quality' },
  { value: 'm4a', label: 'M4A', desc: 'Apple-friendly' },
];

export default function FormatSelector({ selected, onChange, disabled }: FormatSelectorProps) {
  return (
    <div>
      <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
        <Music className="w-4 h-4 text-gray-400" />
        Output Audio Format
      </label>
      <div className="grid grid-cols-3 gap-3">
        {FORMATS.map((fmt) => {
          const active = selected === fmt.value;
          return (
            <button
              key={fmt.value}
              type="button"
              disabled={disabled}
              onClick={() => onChange(fmt.value)}
              className={`
                relative rounded-xl border px-3 py-4 text-center transition-all duration-200
                ${
                  active
                    ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-500/20'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              <span
                className={`block text-base font-bold ${
                  active ? 'text-blue-600' : 'text-gray-700'
                }`}
              >
                {fmt.label}
              </span>
              <span className="block text-xs text-gray-400 mt-0.5">{fmt.desc}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
