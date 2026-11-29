// Stub for '@/app/(auth)/auth' (and the relative './auth' import used by
// app/(auth)/actions.ts). `auth()` returns the session configured in
// stubState instead of touching NextAuth or the database.
const { stubState } = require('./state.cjs');

exports.auth = async () => stubState.session;
exports.signIn = async () => ({});
exports.signOut = async () => {};
exports.handlers = { GET: () => new Response(), POST: () => new Response() };
