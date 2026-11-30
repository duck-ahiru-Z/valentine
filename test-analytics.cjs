const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const script = fs.readFileSync(__dirname + '/analytics.html', 'utf8').match(/<script>([\s\S]*)<\/script>/)[1];

function browser(hostname) {
  const tags = [];
  const context = vm.createContext({
    window: {location: {hostname}},
    document: {referrer: 'https://example.org/start?private=value#answer', createElement: () => ({}), head: {appendChild: tag => tags.push(tag)}},
    URL, Date,
  });
  return {context, tags};
}

test('rerenders send one page view with an Arguments queue and no URL inputs', () => {
  const {context, tags} = browser('revalentine.streamlit.app');
  vm.runInContext(script, context);
  vm.runInContext(script, context);
  assert.equal(tags.length, 1);
  const queue = context.window.dataLayer;
  assert.equal(queue.length, 2);
  assert.equal(Array.isArray(queue[1]), false);
  assert.equal(queue[1][0], 'config');
  assert.equal(queue[1][1], 'G-RQ7XD43X2Q');
  assert.equal(queue[1][2].page_location, 'https://revalentine.streamlit.app/');
  assert.equal(queue[1][2].page_referrer, 'https://example.org/start');
  assert.equal(queue[1][2].allow_google_signals, false);
  assert(!JSON.stringify(queue).includes('private=value'));
});

test('local development does not send production analytics', () => {
  const {context, tags} = browser('localhost');
  vm.runInContext(script, context);
  assert.equal(tags.length, 0);
  assert.equal(context.window.dataLayer, undefined);
});
