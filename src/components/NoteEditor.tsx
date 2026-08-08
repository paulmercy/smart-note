import type { Note, TextColor } from '../types';

interface NoteEditorProps {
  note: Note | null;
  textColor: TextColor;
  onUpdate: (id: string, updates: Partial<Note>) => void;
}

export function NoteEditor({ note, textColor, onUpdate }: NoteEditorProps) {
  if (!note) {
    return (
      <div className="note-editor empty">
        <p className="no-note-msg">Select or create a note</p>
      </div>
    );
  }

  const colorValue = textColor === 'white' ? '#ffffff' : '#39FF14';
  const shadowValue =
    textColor === 'white'
      ? '1px 1px 2px rgba(0,0,0,0.95), 0 0 4px rgba(0,0,0,0.8), 0 0 8px rgba(0,0,0,0.6)'
      : '1px 1px 2px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.8), 0 0 12px rgba(57,255,20,0.3)';

  return (
    <div className="note-editor">
      <input
        className="note-title-input"
        value={note.title}
        placeholder="Note title…"
        onChange={(e) => onUpdate(note.id, { title: e.target.value })}
        style={{
          color: colorValue,
          textShadow: shadowValue,
        }}
      />
      <textarea
        className="note-content-input"
        value={note.content}
        placeholder="Start typing your note…"
        onChange={(e) => onUpdate(note.id, { content: e.target.value })}
        style={{
          color: colorValue,
          textShadow: shadowValue,
        }}
      />
    </div>
  );
}
