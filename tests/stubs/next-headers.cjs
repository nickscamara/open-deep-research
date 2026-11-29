// Stub for 'next/headers' so the 'use server' module can be imported
// outside a Next.js request scope.
exports.cookies = async () => ({
  set() {},
  get() {
    return undefined;
  },
});
