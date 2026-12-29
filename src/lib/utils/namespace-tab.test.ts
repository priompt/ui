// Run: pnpm test  (node's built-in runner + type stripping, no framework)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { namespaceTab } from './namespace-tab.ts';

test('folder and namespace names do not light up other tabs', () => {
	assert.equal(namespaceTab('/acme/tree/main/settings'), 'code');
	assert.equal(namespaceTab('/acme/blob/main/commits/x.prompt'), 'code');
	assert.equal(namespaceTab('/settings-team'), 'code');
	assert.equal(namespaceTab('/acme'), 'code');
});

test('real tab routes still highlight the right tab', () => {
	assert.equal(namespaceTab('/acme/commits/main/'), 'history');
	assert.equal(namespaceTab('/acme/commit/abc123'), 'history');
	assert.equal(namespaceTab('/acme/branches'), 'branches');
	assert.equal(namespaceTab('/acme/compare/main...feature'), 'branches');
	assert.equal(namespaceTab('/acme/settings'), 'settings');
});
