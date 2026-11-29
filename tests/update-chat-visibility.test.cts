import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';

// The repository's TypeScript sources are loaded through tsx's CommonJS
// transform; require() gives us the full exports object, which avoids
// relying on cjs-module-lexer named-export detection in Node 18.
const { updateChatVisibility } = require('../app/(chat)/actions');
const { resetStubState, stubState } = require('./stubs/state.cjs');

// Fixtures: chat-1 belongs to user-owner, chat-2 to user-other.
const OWNER_SESSION = { user: { id: 'user-owner' } };
const OTHER_SESSION = { user: { id: 'user-other' } };

function seedChats() {
  stubState.chats['chat-1'] = {
    id: 'chat-1',
    userId: 'user-owner',
    visibility: 'private',
  };
  stubState.chats['chat-2'] = {
    id: 'chat-2',
    userId: 'user-other',
    visibility: 'private',
  };
}

afterEach(() => {
  resetStubState();
});

test('unauthenticated caller cannot change chat visibility', async () => {
  seedChats();
  stubState.session = null;

  await assert.rejects(
    () => updateChatVisibility({ chatId: 'chat-1', visibility: 'public' }),
    /Unauthorized/,
  );

  assert.equal(stubState.updates.length, 0);
});

test('authenticated non-owner cannot change chat visibility', async () => {
  seedChats();
  stubState.session = OTHER_SESSION;

  await assert.rejects(
    () => updateChatVisibility({ chatId: 'chat-1', visibility: 'public' }),
    /Unauthorized/,
  );

  assert.equal(stubState.updates.length, 0);
});

test('owner can still change chat visibility', async () => {
  seedChats();
  stubState.session = OWNER_SESSION;

  await updateChatVisibility({ chatId: 'chat-1', visibility: 'public' });

  assert.deepEqual(stubState.updates, [
    { chatId: 'chat-1', visibility: 'public' },
  ]);
});
