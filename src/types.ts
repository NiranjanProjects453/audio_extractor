export type AudioFormat = 'mp3' | 'wav' | 'm4a';

export type ExtractionStatus = 'idle' | 'uploading' | 'processing' | 'done' | 'error';

export interface VideoData {
  file: File;
  url: string;
  name: string;
  size: number;
}
