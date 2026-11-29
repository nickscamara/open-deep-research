// Shared mutable state for the test stubs. Imported by both the stub
// modules and the tests so tests can drive session/DB fixtures.
const stubState = {
  // What `auth()` should return for the current test.
  session: null,
  // chatId -> chat row returned by `getChatById`.
  chats: {},
  // Rows recorded by `updateChatVisiblityById`.
  updates: [],
};

function resetStubState() {
  stubState.session = null;
  stubState.chats = {};
  stubState.updates = [];
}

module.exports = { stubState, resetStubState };
