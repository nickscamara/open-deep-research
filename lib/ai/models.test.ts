import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  DEFAULT_REASONING_MODEL_NAME,
  isValidReasoningModelId,
  resolveReasoningModelId,
} from './models';

describe('resolveReasoningModelId', () => {
  it('uses the configured REASONING_MODEL when the client sends the default selection', () => {
    assert.equal(
      resolveReasoningModelId(
        DEFAULT_REASONING_MODEL_NAME,
        'deepseek-ai/DeepSeek-R1',
      ),
      'deepseek-ai/DeepSeek-R1',
    );
  });

  it('keeps an explicit UI selection even when REASONING_MODEL is configured', () => {
    assert.equal(
      resolveReasoningModelId('o3-mini', 'deepseek-ai/DeepSeek-R1'),
      'o3-mini',
    );
  });

  it('ignores REASONING_MODEL values that are not supported and keeps the default selection', () => {
    assert.equal(
      resolveReasoningModelId(DEFAULT_REASONING_MODEL_NAME, 'deepseek-reasoner'),
      DEFAULT_REASONING_MODEL_NAME,
    );
    assert.equal(
      resolveReasoningModelId(DEFAULT_REASONING_MODEL_NAME, ''),
      DEFAULT_REASONING_MODEL_NAME,
    );
    assert.equal(
      resolveReasoningModelId(DEFAULT_REASONING_MODEL_NAME, undefined),
      DEFAULT_REASONING_MODEL_NAME,
    );
  });

  it('honors every documented valid REASONING_MODEL value', () => {
    for (const configured of [
      'o1-mini',
      'deepseek-ai/DeepSeek-R1',
      'gpt-4o',
    ]) {
      assert.equal(
        resolveReasoningModelId(DEFAULT_REASONING_MODEL_NAME, configured),
        configured,
      );
    }
  });
});

describe('isValidReasoningModelId', () => {
  it('accepts the reasoning models documented in the README and .env.example', () => {
    for (const id of ['o1', 'o1-mini', 'o3-mini', 'deepseek-ai/DeepSeek-R1']) {
      assert.equal(isValidReasoningModelId(id), true);
    }
  });

  it('rejects unsupported model ids', () => {
    assert.equal(isValidReasoningModelId('deepseek-reasoner'), false);
    assert.equal(isValidReasoningModelId('not-a-model'), false);
  });
});
