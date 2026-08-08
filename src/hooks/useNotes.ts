import { useState, useEffect, useRef, useCallback } from 'react';
import type { Note, TextColor } from '../types';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
}

function createDefaultNote(): Note {
  const now = Date.now();
  return {
    id: generateId(),
    title: 'New Note',
    content: '',
    color: 'white',
    createdAt: now,
    updatedAt: now,
  };
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load notes on mount
  useEffect(() => {
    (async () => {
      try {
        const data = await window.api.loadNotes();
        const parsed = Array.isArray(data) ? (data as Note[]) : [];
        if (parsed.length > 0) {
          setNotes(parsed);
          setActiveId(parsed[0].id);
        } else {
          const defaultNote = createDefaultNote();
          setNotes([defaultNote]);
          setActiveId(defaultNote.id);
        }
      } catch {
        const defaultNote = createDefaultNote();
        setNotes([defaultNote]);
        setActiveId(defaultNote.id);
      }
      setLoaded(true);
    })();
  }, []);

  // Debounced auto-save
  const save = useCallback((notesToSave: Note[]) => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      window.api.saveNotes(notesToSave);
    }, 500);
  }, []);

  useEffect(() => {
    if (loaded) {
      save(notes);
    }
  }, [notes, loaded, save]);

  const addNote = useCallback(() => {
    const newNote = createDefaultNote();
    setNotes((prev) => [newNote, ...prev]);
    setActiveId(newNote.id);
  }, []);

  const deleteNote = useCallback(
    (id: string) => {
      setNotes((prev) => {
        const filtered = prev.filter((n) => n.id !== id);
        if (activeId === id) {
          setActiveId(filtered.length > 0 ? filtered[0].id : null);
        }
        return filtered;
      });
    },
    [activeId]
  );

  const updateNote = useCallback((id: string, updates: Partial<Note>) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, ...updates, updatedAt: Date.now() } : n
      )
    );
  }, []);

  const activeNote = notes.find((n) => n.id === activeId) ?? null;

  return {
    notes,
    activeNote,
    activeId,
    setActiveId,
    addNote,
    deleteNote,
    updateNote,
  };
}
