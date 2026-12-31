import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const { hosting } = JSON.parse(readFileSync(new URL('../firebase.json', import.meta.url), 'utf8'));

// Serving the project root would also put `.git`, the notes and the training
// scripts online. Only the files named here may go into the public folder.
describe('what goes online', () => {
  it('is a separate folder, never the project root', () => {
    expect(hosting.public).toBe('_site');
    expect(hosting.predeploy[0]).toBe('rm -rf _site');
  });

  it('holds only the page, its code and the licence', () => {
    const copied = hosting.predeploy.filter((step) => step.startsWith('cp '));
    expect(copied).toEqual(['cp -R index.html js LICENSE _site/']);
  });
});
