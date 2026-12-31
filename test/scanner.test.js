const { test } = require('node:test');
const assert = require('node:assert');
const scanner = require('../index.js');

test('demand validation release - scan returns demand-validation status', async () => {
  const result = await scanner.scan('.');
  assert.strictEqual(result.status, 'demand-validation');
});

test('demand validation release - init returns not-implemented status', async () => {
  const result = await scanner.init('.');
  assert.strictEqual(result.status, 'not-implemented');
});

test('package.json has correct name and version', () => {
  const pkg = require('../package.json');
  assert.strictEqual(pkg.name, 'ai-agent-scanner');
  assert.ok(pkg.version.includes('demand-test'));
});