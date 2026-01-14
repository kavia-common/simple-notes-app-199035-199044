import React, { useEffect, useMemo, useRef, useState } from 'react';

/**
 * PUBLIC_INTERFACE
 * Modal editor for creating or editing a note.
 *
 * Accessibility:
 * - Uses role="dialog" and aria-modal
 * - Focuses title input on open
 * - Escape closes
 */
export default function NoteEditor({ isOpen, mode, initialNote, onSave, onCancel }) {
  const titleInputRef = useRef(null);
  const dialogRef = useRef(null);

  const initial = useMemo(() => {
    return {
      title: initialNote?.title ?? '',
      content: initialNote?.content ?? '',
    };
  }, [initialNote]);

  const [title, setTitle] = useState(initial.title);
  const [content, setContent] = useState(initial.content);

  // Reset fields when opening or switching note
  useEffect(() => {
    if (!isOpen) return;
    setTitle(initial.title);
    setContent(initial.content);
  }, [isOpen, initial.title, initial.content]);

  // Focus management + Escape to close
  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement;

    // Focus title after mount
    const t = window.setTimeout(() => {
      titleInputRef.current?.focus();
      titleInputRef.current?.select?.();
    }, 0);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
      if (previouslyFocused && previouslyFocused.focus) previouslyFocused.focus();
    };
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  const canSave = title.trim().length > 0 || content.trim().length > 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSave) return;
    onSave({ title: title.trim(), content: content });
  };

  return (
    <div className="ModalOverlay" role="presentation" onMouseDown={onCancel}>
      <div
        className="Modal"
        role="dialog"
        aria-modal="true"
        aria-label={mode === 'create' ? 'Create note' : 'Edit note'}
        ref={dialogRef}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="Modal__header">
          <h2 className="Modal__title">{mode === 'create' ? 'New note' : 'Edit note'}</h2>
          <button type="button" className="IconButton" onClick={onCancel} aria-label="Close editor">
            ×
          </button>
        </div>

        <form className="Modal__body" onSubmit={handleSubmit}>
          <div className="Field">
            <label className="Label" htmlFor="note-title">
              Title
            </label>
            <input
              id="note-title"
              ref={titleInputRef}
              className="input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Untitled"
            />
          </div>

          <div className="Field">
            <label className="Label" htmlFor="note-content">
              Content
            </label>
            <textarea
              id="note-content"
              className="textarea"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write something…"
              rows={10}
            />
          </div>

          <div className="Modal__footer">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={!canSave}>
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
