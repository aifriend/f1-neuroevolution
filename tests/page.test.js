import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const html = read('index.html');

describe('the page', () => {
  it('names every control for screen readers', () => {
    const controls = [...html.matchAll(/<(?:select|input)\b[^>]*>/g)].map(([tag]) => tag)
      .filter((tag) => !tag.includes('display:none') && !tag.includes('type="checkbox"'));
    expect(controls.length).toBeGreaterThan(0);
    for (const tag of controls) {
      const id = tag.match(/id="([^"]+)"/)[1];
      expect(html.includes(`<label for="${id}"`) || tag.includes('aria-label='), id).toBe(true);
    }
  });

  it('has no text smaller than 12 pixels', () => {
    const sizes = [...html.matchAll(/font-size: (\d+)px/g)].map(([, size]) => Number(size));
    expect(Math.min(...sizes)).toBeGreaterThanOrEqual(12);
  });

  it('makes the old GitHub address forward to race.jafdl.com', () => {
    expect(read('CNAME').trim()).toBe('race.jafdl.com');
  });
});
