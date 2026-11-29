// Stub for '@/lib/db/queries'. In-memory fixtures keep the unit test
// hermetic (no Postgres connection required).
const { stubState } = require('./state.cjs');

exports.getChatById = async ({ id }) => stubState.chats[id] ?? null;

exports.updateChatVisiblityById = async ({ chatId, visibility }) => {
  stubState.updates.push({ chatId, visibility });
};

exports.getUser = async () => [];
exports.createUser = async () => ({});
exports.getMessageById = async () => null;
exports.deleteMessagesByChatIdAfterTimestamp = async () => {};
exports.saveChat = async () => {};
exports.saveMessages = async () => {};
