import { screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { saveNote } from '@/actions/blog';
import { renderWith } from '@/testing/render';

import { Editor } from './editor';

vi.mock('@/actions/blog', () => ({ saveNote: vi.fn(), removeNote: vi.fn() }));
const NOTE = { id: 'n', title: 'One', body: 'Hello', is_public: false, updated_at: '2026-01-01' };

describe('the editor', () => {
  beforeEach(() => vi.clearAllMocks());

  it('shows the page while somebody writes it, and keeps it once they stop', async () => {
    vi.mocked(saveNote).mockResolvedValue(true);
    const { person } = renderWith(<Editor note={NOTE} />);
    await person.type(screen.getByLabelText('Your page, in Markdown'), '{End}{Enter}{Enter}## World');
    expect(screen.getByRole('heading', { name: 'World' })).toBeTruthy();
    await waitFor(() => expect(saveNote).toHaveBeenCalledTimes(1), { timeout: 2000 });
    expect(saveNote).toHaveBeenCalledWith({ id: 'n', title: 'One', body: 'Hello\n\n## World', isPublic: false });
    expect(await screen.findByText('Saved')).toBeTruthy();
  });

  it('says so when it could not', async () => {
    vi.mocked(saveNote).mockRejectedValue(new Error('offline'));
    const { person } = renderWith(<Editor note={NOTE} />);
    await person.type(screen.getByLabelText('Title'), '!');
    expect(await screen.findByText(/Not saved/, {}, { timeout: 2000 })).toBeTruthy();
  });
});
