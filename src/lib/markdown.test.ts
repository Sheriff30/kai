import { describe, expect, it } from 'vitest';

import { calloutOf, insert, minutesToRead, plain, startLines, wordsIn, wrap } from './markdown';

describe('what an article says', () => {
  it('is its words without the marks', () => {
    const page = '## Hello\n\n- **Bold** and `code`\n- [a link](https://x.y)\n\n---\n\n```js\nnot(words)\n```\n> said';
    expect(plain(page)).toBe('Hello Bold and code a link said');
  });
  it('counts words, and takes at least a minute', () => {
    expect(wordsIn('')).toBe(0);
    expect(minutesToRead('one two')).toBe(1);
    expect(minutesToRead('word '.repeat(660))).toBe(3);
  });
});

describe('a box', () => {
  it('is a quote that names its kind', () => {
    expect(calloutOf('Tip: Start small')).toEqual({ kind: 'tip', title: 'Tip: Start small' });
    expect(calloutOf('Information: Keys')?.kind).toBe('info');
    expect(calloutOf('Warning: بلاش')).toEqual({ kind: 'warning', title: 'بلاش' });
  });
  it('is not any quote', () => {
    expect(calloutOf('Maya Angelou')).toBeNull();
    expect(calloutOf('constructor: x')).toBeNull();
  });
});

describe('the tools', () => {
  const at = (text: string, start: number, end: number) => ({ text, start, end });
  it('wrap, and unwrap', () => {
    const on = wrap(at('so good', 3, 7), '**');
    expect(on).toEqual(at('so **good**', 5, 9));
    expect(wrap(on, '**')).toEqual(at('so good', 3, 7));
  });
  it('start each line, and take it back', () => {
    const on = startLines(at('a\nb\nc', 2, 5), '- ');
    expect(on.text).toBe('a\n- b\n- c');
    expect(startLines(on, '- ').text).toBe('a\nb\nc');
  });
  it('put a block on its own', () => {
    expect(insert(at('hi', 2, 2), '```').text).toBe('hi\n\n```\n');
    expect(insert(at('', 0, 0), 'x').text).toBe('x\n');
  });
});
