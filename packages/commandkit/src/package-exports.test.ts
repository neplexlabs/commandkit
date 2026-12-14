import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { describe, it } from 'vitest';

const cliExports = [
  'compiler',
  'appProcess',
  'development',
  'production',
  'env',
  'cli',
  'typeChecker',
  'utilities',
].join(', ');

describe.each(['commonjs', 'module'] as const)(
  'public exports (%s)',
  (format) => {
    const runNode = (source: string) => {
      const assertImport =
        format === 'commonjs'
          ? "const assert = require('node:assert/strict');"
          : "import assert from 'node:assert/strict';";

      // Use Node directly so Vitest's alias cannot bypass the package exports.
      execFileSync(
        process.execPath,
        [`--input-type=${format}`, '--eval', `${assertImport}\n${source}`],
        { cwd: join(__dirname, '..'), encoding: 'utf8' },
      );
    };

    it('exports useEvents and returns the current event channel', () => {
      const imports =
        format === 'commonjs'
          ? `const { useEvents } = require('commandkit/events');
           const { provideContext } = require('./dist/context/async-context.js');`
          : `import { useEvents } from 'commandkit/events';
           import { provideContext } from './dist/context/async-context.js';`;

      runNode(`${imports}
      const events = {};
      const environment = { commandkit: { events } };
      assert.equal(provideContext(environment, useEvents), events);
    `);
    });

    it('exports the CLI namespaces', () => {
      const imports =
        format === 'commonjs'
          ? `const { ${cliExports} } = require('commandkit/cli');`
          : `import { ${cliExports} } from 'commandkit/cli';`;

      runNode(`${imports}
      for (const cliModule of [${cliExports}]) {
        assert.ok(cliModule && typeof cliModule === 'object');
      }
    `);
    });
  },
);
