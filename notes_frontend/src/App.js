import React, { useMemo, useState } from 'react';
import './App.css';
import Header from './components/Header';
import NotesList from './components/NotesList';
import NoteEditor from './components/NoteEditor';
import { useLocalStorage } from './hooks/useLocalStorage';

const STORAGE_KEY = 'notes_v1';

/**
 * Creates a reasonably unique client-side id without additional deps.
 */
function createId() {
  return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * PUBLIC_INTERFACE
 * Main application component for the frontend-only Notes SPA.
 */
function App() {
  const [notes, setNotes] = useLocalStorage(STORAGE_KEY, []);
  const [selectedNoteId, setSelectedNoteId] = useState(null);
  const [query, setQuery] = useState('');
  const [editorState, setEditorState] = useState({ isOpen: false, mode: 'create', noteId: null });

  const filteredNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = Array.isArray(notes) ? notes : [];
    const filtered = q
      ? base.filter((n) => (n.title || '').toLowerCase().includes(q))
      : base;

    // Show most recently updated first
    return [...filtered].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  }, [notes, query]);

  const selectedNote = useMemo(() => {
    if (!editorState.noteId) return null;
    return (Array.isArray(notes) ? notes : []).find((n) => n.id === editorState.noteId) || null;
  }, [notes, editorState.noteId]);

  // PUBLIC_INTERFACE
  const handleCreate = () => {
    setEditorState({ isOpen: true, mode: 'create', noteId: null });
  };

  // PUBLIC_INTERFACE
  const handleEdit = (noteId) => {
    setEditorState({ isOpen: true, mode: 'edit', noteId });
  };

  // PUBLIC_INTERFACE
  const handleCancelEditor = () => {
    setEditorState((s) => ({ ...s, isOpen: false }));
  };

  // PUBLIC_INTERFACE
  const handleSave = ({ title, content }) => {
    const now = Date.now();

    setNotes((prev) => {
      const safePrev = Array.isArray(prev) ? prev : [];

      if (editorState.mode === 'create') {
        const newNote = {
          id: createId(),
          title,
          content,
          createdAt: now,
          updatedAt: now,
        };
        return [newNote, ...safePrev];
      }

      // edit mode
      const idx = safePrev.findIndex((n) => n.id === editorState.noteId);
      if (idx === -1) return safePrev;

      const updated = {
        ...safePrev[idx],
        title,
        content,
        updatedAt: now,
      };

      const next = [...safePrev];
      next[idx] = updated;
      return next;
    });

    setEditorState((s) => ({ ...s, isOpen: false }));
  };

  // PUBLIC_INTERFACE
  const handleDelete = (noteId) => {
    const note = (Array.isArray(notes) ? notes : []).find((n) => n.id === noteId);
    const title = (note?.title || '').trim() || 'Untitled';
    const ok = window.confirm(`Delete "${title}"? This cannot be undone.`);
    if (!ok) return;

    setNotes((prev) => {
      const safePrev = Array.isArray(prev) ? prev : [];
      return safePrev.filter((n) => n.id !== noteId);
    });

    if (selectedNoteId === noteId) setSelectedNoteId(null);
    if (editorState.isOpen && editorState.noteId === noteId) setEditorState({ isOpen: false, mode: 'create', noteId: null });
  };

  return (
    <div className="App">
      <Header query={query} onQueryChange={setQuery} onCreateNote={handleCreate} />

      <main className="Main">
        <section className="Panel Panel--list" aria-label="Notes list">
          <div className="Panel__header">
            <h2 className="Panel__title">Your notes</h2>
            <div className="Panel__meta" aria-label="Note count">
              {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'}
            </div>
          </div>

          <NotesList
            notes={filteredNotes}
            selectedNoteId={selectedNoteId}
            onSelect={setSelectedNoteId}
            onEdit={handleEdit}
            onDelete={handleDelete}
            emptyTitle={query.trim() ? 'No matches' : 'No notes yet'}
            emptyDescription={
              query.trim()
                ? 'Try a different title search.'
                : 'Create your first note to get started. Notes are stored locally in your browser.'
            }
          />
        </section>

        <section className="Panel Panel--details" aria-label="Selected note preview">
          {selectedNoteId ? (
            (() => {
              const note = (Array.isArray(notes) ? notes : []).find((n) => n.id === selectedNoteId);
              if (!note) return null;

              const title = (note.title || '').trim() || 'Untitled';
              const content = (note.content || '').trim();

              return (
                <div className="Preview">
                  <div className="Preview__header">
                    <h2 className="Preview__title">{title}</h2>
                    <div className="Preview__actions">
                      <button type="button" className="btn btn-secondary" onClick={() => handleEdit(note.id)}>
                        Edit
                      </button>
                      <button type="button" className="btn btn-danger" onClick={() => handleDelete(note.id)}>
                        Delete
                      </button>
                    </div>
                  </div>
                  <div className="Preview__meta">
                    Updated {new Date(note.updatedAt).toLocaleString()}
                  </div>
                  <div className="Preview__content">{content ? content : 'No content yet.'}</div>
                </div>
              );
            })()
          ) : (
            <div className="EmptyState EmptyState--compact" role="status" aria-live="polite">
              <h2 className="EmptyState__title">Select a note</h2>
              <p className="EmptyState__desc">Choose a note from the list, or create a new one.</p>
              <button type="button" className="btn btn-primary" onClick={handleCreate}>
                New note
              </button>
            </div>
          )}
        </section>
      </main>

      <NoteEditor
        isOpen={editorState.isOpen}
        mode={editorState.mode}
        initialNote={editorState.mode === 'edit' ? selectedNote : null}
        onSave={handleSave}
        onCancel={handleCancelEditor}
      />
    </div>
  );
}

export default App;
