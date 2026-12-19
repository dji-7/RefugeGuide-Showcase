// Run with node --test demo.test.js. A small DOM stub exercises state, not layout.
const test = require('node:test');
const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync(__dirname + '/index.html', 'utf8');
const elements = Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)]
  .map(([,id]) => [id, { style: {} }]));
const motion = {matches: false, addEventListener(_, fn) { this.change = fn; }};
global.document = {getElementById: id => elements[id]};
global.matchMedia = () => motion;
require('./demo.js');

test('offline restart preserves a withdrawal until reset', () => {
  elements.withdraw.onclick();
  elements.restart.onclick();
  assert.equal(elements.guide.hidden, true);
  assert.equal(elements.removed.hidden, false);
  assert.equal(elements.network.textContent, 'Offline');
  elements.reset.onclick();
  elements.restart.onclick();
  assert.equal(elements.guide.hidden, false);
});

test('changing language preserves the selected topic', () => {
  elements.next.onclick();
  elements.switch.onclick();
  assert.equal(elements.translation.lang, 'fr');
  assert.equal(elements.topic.textContent, 'Langue');
  elements.switch.onclick();
  assert.equal(elements.topic.textContent, 'Language');
});

test('reduced motion takes precedence and remembers a manual pause', () => {
  const state = () => elements.moon.style.animationPlayState;
  assert.equal(state(), 'running');
  motion.matches = true;
  motion.change();
  assert.equal(state(), 'paused');
  assert.equal(elements.motion.disabled, true);
  motion.matches = false;
  motion.change();
  elements.motion.onclick();
  motion.matches = true;
  motion.change();
  motion.matches = false;
  motion.change();
  assert.equal(state(), 'paused');
  elements.motion.onclick();
  assert.equal(state(), 'running');
});
