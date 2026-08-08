export type TextColor = 'white' | 'green';

export interface Note {
  id: string;
  title: string;
  content: string;
  color: TextColor;
  createdAt: number;
  updatedAt: number;
}

export interface SmartNoteAPI {
  loadNotes: () => Promise<Note[]>;
  saveNotes: (notes: Note[]) => Promise<boolean>;
  setOpacity: (value: number) => Promise<boolean>;
  setAlwaysOnTop: (value: boolean) => Promise<boolean>;
  closeWindow: () => Promise<boolean>;
  minimizeWindow: () => Promise<boolean>;
}

declare global {
  interface Window {
    api: SmartNoteAPI;
  }
}
