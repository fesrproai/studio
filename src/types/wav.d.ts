// src/types/wav.d.ts
declare module 'wav' {
  import { Writable, Readable } from 'stream';

  interface WriterOptions {
    channels?: number;
    sampleRate?: number;
    bitDepth?: number;
    format?: number; // 1 for PCM
  }

  export class Writer extends Writable {
    constructor(options?: WriterOptions);
  }

  interface ReaderOptions {
    // Add any options if needed, though usually not for basic reading
  }
  
  export class Reader extends Readable {
    constructor(options?: ReaderOptions);
    on(event: 'format', listener: (format: any) => void): this;
    on(event: 'data', listener: (chunk: Buffer) => void): this;
    on(event: 'end', listener: () => void): this;
    on(event: 'error', listener: (err: Error) => void): this;
  }
}
