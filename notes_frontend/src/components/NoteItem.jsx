import React from 'react';

/**
 * PUBLIC_INTERFACE
 * Single note list item.
 */
export default function NoteItem({ note, isSelected, onSelect, onEdit, onDelete }) {
  const title = (note.title || '').trim() || 'Untitled';
  const preview = (note.content || '').trim();

  return (
    <li className={`NoteItem ${isSelected ? 'is-selected' : ''}`}>
      <button
        type="button"
        className="NoteItem__main"
        onClick={onSelect}
        aria-current={isSelected ? 'true' : undefined}
      >
        <div className="NoteItem__titleRow">
          <span className="NoteItem__title">{title}</span>
          <span className="NoteItem__meta">{new Date(note.updatedAt).toLocaleString()}</span>
        </div>
        <div className="NoteItem__preview">{preview ? preview : 'No content yet.'}</div>
      </button>

      <div className="NoteItem__actions" aria-label={`Actions for ${title}`}>
        <button type="button" className="btn btn-secondary btn-small" onClick={onEdit}>
          Edit
        </button>
        <button type="button" className="btn btn-danger btn-small" onClick={onDelete}>
          Delete
        </button>
      </div>
    </li>
  );
}
