'use client';

import { useEffect, useRef, useState } from 'react';

import { saveNote } from '@/actions/blog';
import type { Note } from '@/server/blog';

const PAUSE = 700;

/** A page that keeps itself, a moment after somebody stops typing. */
export const useDraft = (note: Note) => {
  const [draft, setDraft] = useState({ title: note.title, body: note.body, isPublic: note.is_public });
  const [state, setState] = useState<'kept' | 'keeping' | 'failed'>('kept');
  const kept = useRef(draft);

  useEffect(() => {
    if (draft === kept.current) return;
    const timer = setTimeout(async () => {
      const isKept = await saveNote({ id: note.id, ...draft }).catch(() => false);
      if (isKept) kept.current = draft;
      setState(isKept ? 'kept' : 'failed');
    }, PAUSE);
    return () => clearTimeout(timer);
  }, [draft, note.id]);

  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (draft !== kept.current) event.preventDefault();
    };
    globalThis.addEventListener('beforeunload', warn);
    return () => globalThis.removeEventListener('beforeunload', warn);
  }, [draft]);

  const update = (change: Partial<typeof draft>) => {
    setDraft((then) => ({ ...then, ...change }));
    setState('keeping');
  };
  return { draft, state, update };
};
