import React from 'react';
import NoteItem from './NoteItem';

/**
 * PUBLIC_INTERFACE
 * Notes list for browsing/selecting and performing edit/delete actions.
 */
export default function NotesList({
  notes,
  selectedNoteId,
  onSelect,
  onEdit,
  onDelete,
  emptyTitle,
  emptyDescription,
}) {
  if (!notes.length) {
    return (
      <div className="EmptyState" role="status" aria-live="polite">
        <h2 className="EmptyState__title">{emptyTitle}</h2>
        <p className="EmptyState__desc">{emptyDescription}</p>
      </div>
    );
  }

  return (
    <ul className="NotesList" aria-label="Notes">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          isSelected={note.id === selectedNoteId}
          onSelect={() => onSelect(note.id)}
          onEdit={() => onEdit(note.id)}
          onDelete={() => onDelete(note.id)}
        />
      ))}
    </ul>
  );
}
