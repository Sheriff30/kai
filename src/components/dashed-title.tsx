import type { ReactNode } from 'react';

/** A heading with a short blue line after its last word. */
export const DashedTitle = ({ as: Tag = 'h2', children }: { as?: 'h1' | 'h2'; children: ReactNode }) => (
  <Tag className="title after:ms-2.5 after:inline-block after:h-0.75 after:w-10 after:bg-sky">{children}</Tag>
);
