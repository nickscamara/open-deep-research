// ESM fallback for the same stubs handled in register.mjs.
const STUBS = [
  { specifiers: ['@/app/(auth)/auth'], file: 'auth.cjs' },
  { specifiers: ['@/lib/db/queries'], file: 'db-queries.cjs' },
  {
    specifiers: ['@/components/visibility-selector'],
    file: 'visibility-selector.cjs',
  },
  { specifiers: ['@/lib/ai/models'], file: 'ai.cjs' },
  { specifiers: ['@/lib/ai'], file: 'ai.cjs' },
  { specifiers: ['ai'], file: 'ai.cjs' },
  { specifiers: ['next/headers'], file: 'next-headers.cjs' },
];

function isModuleUnderTest(parentURL) {
  if (!parentURL) return false;
  const decoded = decodeURIComponent(parentURL);
  return decoded.includes('/app/(chat)/actions.');
}

export async function resolve(specifier, context, nextResolve) {
  if (isModuleUnderTest(context.parentURL)) {
    for (const entry of STUBS) {
      if (entry.specifiers.includes(specifier)) {
        return { url: new URL(entry.file, import.meta.url).href, shortCircuit: true };
      }
    }
  }
  return nextResolve(specifier, context);
}
