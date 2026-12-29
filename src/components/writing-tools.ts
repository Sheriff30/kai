import {
  Bold,
  Code,
  Heading2,
  Image,
  Italic,
  Lightbulb,
  Link2,
  List,
  ListOrdered,
  type LucideIcon,
  Quote,
  SquareCode,
  Table,
} from 'lucide-react';

import { insert, type Selection, startLines, wrap } from '@/lib/markdown';

export type Tool = { name: string; Icon: LucideIcon; key?: string; change: (selection: Selection) => Selection };

const HTTPS = 'https://';
const link = ({ text, start, end }: Selection): Selection => ({
  text: `${text.slice(0, start)}[${text.slice(start, end)}](${HTTPS})${text.slice(end)}`,
  start: end + 3,
  end: end + 3 + HTTPS.length,
});

/** What the buttons over the page do. Those with a key also answer to it, with Ctrl or ⌘. */
export const TOOLS: Tool[] = [
  { name: 'bold', Icon: Bold, key: 'b', change: (at) => wrap(at, '**') },
  { name: 'italic', Icon: Italic, key: 'i', change: (at) => wrap(at, '*') },
  { name: 'code', Icon: Code, key: 'e', change: (at) => wrap(at, '`') },
  { name: 'heading', Icon: Heading2, change: (at) => startLines(at, '## ') },
  { name: 'list', Icon: List, change: (at) => startLines(at, '- ') },
  { name: 'numbers', Icon: ListOrdered, change: (at) => startLines(at, '1. ') },
  { name: 'quote', Icon: Quote, change: (at) => startLines(at, '> ') },
  { name: 'link', Icon: Link2, key: 'k', change: link },
  { name: 'picture', Icon: Image, change: (at) => insert(at, `![](${HTTPS})`) },
  { name: 'tip', Icon: Lightbulb, change: (at) => insert(at, '> **Tip: …**\n> …') },
  { name: 'block', Icon: SquareCode, change: (at) => insert(at, '```js\n\n```') },
  { name: 'table', Icon: Table, change: (at) => insert(at, '|  |  |\n| --- | --- |\n|  |  |') },
];
