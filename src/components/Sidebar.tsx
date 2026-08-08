import type { Note } from '../types';

interface SidebarProps {
  notes: Note[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onAdd: () => void;
  onDelete: (id: string) => void;
}

export function Sidebar({ notes, activeId, onSelect, onAdd, onDelete }: SidebarProps) {
  return (
    <div className="sidebar">
      <button className="sidebar-add-btn" onClick={onAdd} title="Add new note">
        + New
      </button>
      <div className="sidebar-list">
        {notes.length === 0 && (
          <div className="sidebar-empty">No notes yet</div>
        )}
        {notes.map((note) => (
          <div
            key={note.id}
            className={`sidebar-item ${note.id === activeId ? 'active' : ''}`}
            onClick={() => onSelect(note.id)}
          >
            <span className="sidebar-item-title">
              {note.title || 'Untitled'}
            </span>
            <button
              className="sidebar-item-delete"
              title="Delete note"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(note.id);
              }}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
