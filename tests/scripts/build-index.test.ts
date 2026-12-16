import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const oldDate = '2020-01-01';

describe('build-index catalogue timestamp', () => {
  let root: string;
  let output: string;
  let plugin: string;

  function build(): string {
    execFileSync(process.execPath, [path.join(root, 'scripts', 'build-index.mts')]);
    return fs.readFileSync(output, 'utf8');
  }

  function writePlugin(description: string): void {
    fs.writeFileSync(plugin, JSON.stringify({ name: 'ezai-test', description }));
  }

  function savedCatalogue(): string {
    const current = JSON.parse(build());
    const previous = JSON.stringify({ ...current, updatedAt: oldDate }, null, 2);
    fs.writeFileSync(output, previous);
    return previous;
  }

  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), 'ezai-catalogue-'));
    output = path.join(root, '.claude-plugin', 'marketplace.json');
    plugin = path.join(root, 'plugins', 'ezai-test', '.claude-plugin', 'plugin.json');
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.mkdirSync(path.dirname(plugin), { recursive: true });
    fs.cpSync(
      path.join(__dirname, '..', '..', 'scripts', 'lib'),
      path.join(root, 'scripts', 'lib'),
      {
        recursive: true,
      }
    );
    fs.copyFileSync(
      path.join(__dirname, '..', '..', 'scripts', 'build-index.mts'),
      path.join(root, 'scripts', 'build-index.mts')
    );
    fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify({ version: '1.0.0' }));
    writePlugin('Original description');
  });

  afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

  it('leaves an unchanged catalogue byte-for-byte stable on a later day', () => {
    const previous = savedCatalogue();

    expect(build()).toBe(previous);
  });

  it('updates the date on a real catalogue change', () => {
    savedCatalogue();
    writePlugin('Updated description');

    const catalogue = JSON.parse(build());
    expect(catalogue.updatedAt).not.toBe(oldDate);
    expect(catalogue.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(catalogue.plugins).toEqual([
      expect.objectContaining({ name: 'ezai-test', description: 'Updated description' }),
    ]);
  });

  it('regenerates a malformed previous catalogue', () => {
    fs.writeFileSync(output, '{');
    expect(JSON.parse(build()).plugins).toHaveLength(1);
  });
});
