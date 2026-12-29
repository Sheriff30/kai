import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Prose } from './prose';

describe('an article', () => {
  it('runs nothing it is given', () => {
    const { container } = render(
      <Prose>{'<script>alert(1)</script>\n\n<img src=x onerror=alert(1)>\n\n[press](javascript:alert(1))'}</Prose>,
    );
    expect(container.querySelector('script, img')).toBeNull();
    expect(screen.getByText('press').getAttribute('href')).toBe('');
  });

  it('turns a named quote into a box, and leaves the others', () => {
    const { container } = render(<Prose>{'> **Tip: Start Small**\n> Begin.\n\nThen.\n\n> Just said.'}</Prose>);
    expect(container.querySelector('.callout-tip')?.textContent).toContain('Begin.');
    expect(container.querySelector('blockquote')?.textContent).toContain('Just said.');
  });

  it('gives headings an address, and code its colours', () => {
    const { container } = render(<Prose>{'## What Is It?\n\n```js\nconst a = 1;\n```'}</Prose>);
    expect(container.querySelector('#what-is-it')).toBeTruthy();
    expect(container.querySelector('.hljs-keyword')?.textContent).toBe('const');
  });
});
