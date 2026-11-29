// Entry point for the test stub loader. Used as:
//   node --import tsx --import ./tests/stubs/register.mjs <test file>
//
// This repository's TypeScript sources are loaded through tsx's CommonJS
// transform, which resolves tsconfig path aliases before module
// resolution. Stubbing therefore matches on the resolved target path
// (and on bare specifiers for 'ai' and 'next/headers') for requires
// originating from the module under test, app/(auth)/actions.ts. An ESM
// loader hook (hook.mjs) is registered as well for environments that
// load these sources as ESM.
import Module from 'node:module';
import { register } from 'node:module';
import { fileURLToPath } from 'node:url';

const stubDir = new URL('./', import.meta.url);
const stubPath = (name) => fileURLToPath(new URL(name, stubDir).href);

// Resolved target paths (tsx rewrites '@/*' aliases to absolute paths
// before CommonJS resolution) mapped to stub modules.
const PATH_STUBS = [
  { suffix: '/lib/db/queries.ts', file: 'db-queries.cjs' },
  { suffix: '/app/(auth)/auth.ts', file: 'auth.cjs' },
  { suffix: '/components/visibility-selector.tsx', file: 'visibility-selector.cjs' },
  { suffix: '/lib/ai/models.ts', file: 'ai.cjs' },
  { suffix: '/lib/ai/index.ts', file: 'ai.cjs' },
];

// Bare specifiers mapped to stub modules.
const BARE_STUBS = {
  ai: 'ai.cjs',
  'next/headers': 'next-headers.cjs',
};

function isModuleUnderTest(parentPath) {
  if (!parentPath) return false;
  const decoded = decodeURIComponent(parentPath);
  return decoded.includes('/app/(chat)/actions.');
}

function matchStub(request, parentPath) {
  if (!isModuleUnderTest(parentPath)) return null;
  const bare = BARE_STUBS[request];
  if (bare) return stubPath(bare);
  let decodedRequest = request;
  try {
    decodedRequest = decodeURIComponent(request);
  } catch {
    // keep the raw request
  }
  for (const entry of PATH_STUBS) {
    if (decodedRequest.endsWith(entry.suffix)) {
      return stubPath(entry.file);
    }
  }
  return null;
}

const originalResolveFilename = Module._resolveFilename;
Module._resolveFilename = function (request, parent, isMain, options) {
  const stub = matchStub(request, parent?.filename);
  if (stub) {
    return stub;
  }
  return originalResolveFilename.call(this, request, parent, isMain, options);
};

register('./hook.mjs', import.meta.url);
