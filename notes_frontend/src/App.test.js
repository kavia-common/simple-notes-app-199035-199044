import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

function openEditor() {
  const newBtn = screen.getByRole('button', { name: /new note/i });
  fireEvent.click(newBtn);
}

function fillAndSave({ title, content }) {
  const titleInput = screen.getByLabelText(/title/i);
  const contentInput = screen.getByLabelText(/content/i);

  fireEvent.change(titleInput, { target: { value: title } });
  fireEvent.change(contentInput, { target: { value: content } });

  const saveBtn = screen.getByRole('button', { name: /save/i });
  fireEvent.click(saveBtn);
}

test('can add, edit, and delete a note (smoke)', () => {
  // Ensure deterministic, isolated localStorage
  window.localStorage.clear();

  render(<App />);

  openEditor();
  fillAndSave({ title: 'First', content: 'Hello' });

  // Note appears in list
  expect(screen.getByText('First')).toBeInTheDocument();

  // Select and edit from preview panel
  fireEvent.click(screen.getByRole('button', { name: /first/i }));
  fireEvent.click(screen.getAllByRole('button', { name: /edit/i })[0]);

  fillAndSave({ title: 'First updated', content: 'Hello again' });
  expect(screen.getByText('First updated')).toBeInTheDocument();

  // Delete with confirmation
  const confirmSpy = jest.spyOn(window, 'confirm').mockImplementation(() => true);
  fireEvent.click(screen.getAllByRole('button', { name: /delete/i })[0]);
  confirmSpy.mockRestore();

  expect(screen.queryByText('First updated')).not.toBeInTheDocument();
});
