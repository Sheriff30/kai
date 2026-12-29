/** What a line of Markdown says, without its marks. */
export const plain = (markdown: string) =>
  markdown
    .replaceAll(/```[\s\S]*?```/g, ' ')
    .replaceAll(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replaceAll(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replaceAll(/^\s*(?:#{1,6}|>|[-*+]|\d+\.)\s+/gm, '')
    .replaceAll(/[*_`|]|^-{3,}$/gm, '')
    .replaceAll(/\s+/g, ' ')
    .trim();

export const wordsIn = (markdown: string) => plain(markdown).split(' ').filter(Boolean).length;
const WORDS_A_MINUTE = 220;
export const minutesToRead = (markdown: string) => Math.max(1, Math.round(wordsIn(markdown) / WORDS_A_MINUTE));

const CALLOUTS = { tip: 'tip', warning: 'warning', info: 'info', information: 'info' } as const;
type Callout = (typeof CALLOUTS)[keyof typeof CALLOUTS];
/** A quote that starts with "Tip:", "Warning:" or "Info:" in bold is a box of that kind. In Arabic that first word is not shown. */
export const calloutOf = (title: string): { kind: Callout; title: string } | null => {
  const [, word = '', rest = ''] = /^(\w+):\s*(.*)$/s.exec(title) ?? [];
  const kind = Object.entries(CALLOUTS).find(([name]) => name === word.toLowerCase())?.[1];
  return kind ? { kind, title: /[\u0600-\u06ff]/.test(rest) ? rest : title } : null;
};

export type Selection = { text: string; start: number; end: number };
/** Puts marks round what is selected, or takes them off if they are there. */
export const wrap = ({ text, start, end }: Selection, mark: string): Selection => {
  const inside = text.slice(start, end);
  const [before, after] = [text.slice(0, start), text.slice(end)];
  if (before.endsWith(mark) && after.startsWith(mark))
    return {
      text: before.slice(0, -mark.length) + inside + after.slice(mark.length),
      start: start - mark.length,
      end: end - mark.length,
    };
  return { text: before + mark + inside + mark + after, start: start + mark.length, end: end + mark.length };
};
/** Puts something at the start of each selected line, or takes it off if they all have it. */
export const startLines = ({ text, start, end }: Selection, mark: string): Selection => {
  const from = text.lastIndexOf('\n', start - 1) + 1;
  const next = text.indexOf('\n', end);
  const to = next === -1 ? text.length : next;
  const lines = text.slice(from, to).split('\n');
  const isOn = lines.every((line) => line.startsWith(mark));
  const changed = lines.map((line) => (isOn ? line.slice(mark.length) : mark + line)).join('\n');
  return { text: text.slice(0, from) + changed + text.slice(to), start: from, end: from + changed.length };
};
/** Puts a block after the cursor, with an empty line before it. */
export const insert = ({ text, end }: Selection, block: string): Selection => {
  const before = text.slice(0, end);
  const gap = before === '' || before.endsWith('\n\n') ? '' : before.endsWith('\n') ? '\n' : '\n\n';
  const at = end + gap.length + block.length;
  return { text: `${before}${gap}${block}\n${text.slice(end)}`, start: at, end: at };
};
