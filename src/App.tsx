import { useState, useEffect, useCallback } from 'react';
import { useNotes } from './hooks/useNotes';
import { TitleBar } from './components/TitleBar';
import { Sidebar } from './components/Sidebar';
import { NoteEditor } from './components/NoteEditor';
import type { TextColor } from './types';

export default function App() {
  const { notes, activeNote, activeId, setActiveId, addNote, deleteNote, updateNote } =
    useNotes();

  const [opacity, setOpacity] = useState(0.85);
  const [opacityEnabled, setOpacityEnabled] = useState(true);
  const [alwaysOnTop, setAlwaysOnTop] = useState(true);
  const [textColor, setTextColor] = useState<TextColor>('white');

  // Apply opacity to the Electron window
  useEffect(() => {
    if (window.api) {
      window.api.setOpacity(opacityEnabled ? opacity : 0.01);
    }
  }, [opacity, opacityEnabled]);

  // Keep always-on-top in sync
  useEffect(() => {
    if (window.api) {
      window.api.setAlwaysOnTop(alwaysOnTop);
    }
  }, [alwaysOnTop]);

  const handleToggleOpacity = useCallback(() => {
    setOpacityEnabled((prev) => !prev);
  }, []);

  const handleToggleColor = useCallback(() => {
    setTextColor((prev) => (prev === 'white' ? 'green' : 'white'));
  }, []);

  const handleToggleAlwaysOnTop = useCallback(() => {
    setAlwaysOnTop((prev) => !prev);
  }, []);

  // Sync text color with active note's stored color
  useEffect(() => {
    if (activeNote?.color) {
      setTextColor(activeNote.color);
    }
  }, [activeId]); // eslint-disable-line react-hooks/exhaustive-deps

  // When text color changes, update the active note
  useEffect(() => {
    if (activeId && activeNote && activeNote.color !== textColor) {
      updateNote(activeId, { color: textColor });
    }
  }, [textColor]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="app-container">
      <TitleBar
        opacity={opacity}
        setOpacity={setOpacity}
        opacityEnabled={opacityEnabled}
        onToggleOpacity={handleToggleOpacity}
        alwaysOnTop={alwaysOnTop}
        onToggleAlwaysOnTop={handleToggleAlwaysOnTop}
        textColor={textColor}
        onToggleColor={handleToggleColor}
      />
      <div className="app-body">
        <Sidebar
          notes={notes}
          activeId={activeId}
          onSelect={setActiveId}
          onAdd={addNote}
          onDelete={deleteNote}
        />
        <NoteEditor
          note={activeNote}
          textColor={textColor}
          onUpdate={updateNote}
        />
      </div>
    </div>
  );
}
