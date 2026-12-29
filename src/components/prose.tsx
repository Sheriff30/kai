import { Children, isValidElement, type ReactNode } from 'react';
import css from 'highlight.js/lib/languages/css';
import javascript from 'highlight.js/lib/languages/javascript';
import json from 'highlight.js/lib/languages/json';
import xml from 'highlight.js/lib/languages/xml';
import Markdown, { type Components } from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';

import { calloutOf } from '@/lib/markdown';

import { Mark } from './mark';

const LANGUAGES = { css, javascript, js: javascript, ts: javascript, json, html: xml, xml };

const childrenOf = (node: ReactNode): ReactNode =>
  isValidElement<{ children?: ReactNode }>(node) ? node.props.children : null;
const textOf = (node: ReactNode): string => {
  if (typeof node === 'string') return node;
  return Array.isArray(node) ? node.map(textOf).join('') : isValidElement(node) ? textOf(childrenOf(node)) : '';
};
/** The heading's own address. */
const idOf = (children: ReactNode) =>
  textOf(children)
    .toLowerCase()
    .replaceAll(/[^\p{L}\p{N}]+/gu, '-')
    .replaceAll(/^-|-$/g, '');

const COMPONENTS: Components = {
  h2: ({ children }) => <h2 id={idOf(children)}>{children}</h2>,
  h3: ({ children }) => <h3 id={idOf(children)}>{children}</h3>,
  a: ({ href, children }) => (
    <a href={href} {...(href?.startsWith('http') && { rel: 'nofollow ugc noopener' })}>
      {children}
    </a>
  ),
  img: ({ src, alt }) => (
    <span className="figure">
      {/* oxlint-disable-next-line nextjs/no-img-element -- it can come from anywhere */}
      <img src={typeof src === 'string' ? src : undefined} alt={alt ?? ''} loading="lazy" />
      {alt && <span aria-hidden="true">{alt}</span>}
    </span>
  ),
  pre: ({ children }) => <pre dir="ltr">{children}</pre>,
  table: ({ children }) => (
    <div className="table-box">
      <table>{children}</table>
    </div>
  ),
  blockquote: ({ children }) => {
    const [first, ...rest] = Children.toArray(children).filter((child) => isValidElement(child));
    const [strong, ...after] = Children.toArray(childrenOf(first));
    const callout = isValidElement(strong) && strong.type === 'strong' ? calloutOf(textOf(strong)) : null;
    if (!callout) return <blockquote>{children}</blockquote>;
    return (
      <aside className={`callout callout-${callout.kind}`}>
        <Mark name={`icon-${callout.kind}`} className="size-5" />
        <div>
          <strong>{callout.title}</strong>
          <p>{after}</p>
          {rest}
        </div>
      </aside>
    );
  },
};

/** Markdown as the site shows it. HTML inside it is not run: it stays words. */
export const Prose = ({ children, isArticle }: { children: string; isArticle?: boolean }) => (
  <div className={isArticle ? 'prose prose-article' : 'prose'}>
    <Markdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[[rehypeHighlight, { languages: LANGUAGES, detect: false }]]}
      components={COMPONENTS}
    >
      {children}
    </Markdown>
  </div>
);
