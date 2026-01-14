import React from 'react';

/**
 * PUBLIC_INTERFACE
 * Application header: title, search input, and primary action.
 */
export default function Header({ query, onQueryChange, onCreateNote }) {
  return (
    <header className="Header">
      <div className="Header__inner">
        <div className="Header__brand" aria-label="App title">
          <div className="Header__logo" aria-hidden="true">
            N
          </div>
          <div className="Header__titles">
            <h1 className="Header__title">Notes</h1>
            <p className="Header__subtitle">Quick, local, and private.</p>
          </div>
        </div>

        <div className="Header__actions">
          <div className="Header__search">
            <label className="sr-only" htmlFor="note-search">
              Search notes by title
            </label>
            <input
              id="note-search"
              className="input"
              type="search"
              placeholder="Search by title…"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
            />
          </div>

          <button type="button" className="btn btn-primary" onClick={onCreateNote}>
            New note
          </button>
        </div>
      </div>
    </header>
  );
}
