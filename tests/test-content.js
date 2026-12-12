const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const html = fs.readFileSync('index.html', 'utf8');
const script = html.match(/<script>([\\s\\S]*?)<\\/script>/i);
assert.ok(script, 'index.html must contain the application script');
new Function(script[1]); // Syntax check without executing browser-only code.

const bankMatch = script[1].match(/const bank=(\\{[\\s\\S]*?\\});\\nconst \\$=/);
assert.ok(bankMatch, 'question bank must remain parseable as a standalone object');
const bank = vm.runInNewContext('(' + bankMatch[1] + ')');

assert.deepEqual(Object.keys(bank).sort(), ['上册', '下册']);
let total = 0;
for (const term of ['上册', '下册']) {
  assert.deepEqual(Object.keys(bank[term]).sort(), ['1', '2', '3', '4']);
  for (const level of ['1', '2', '3', '4']) {
    assert.ok(bank[term][level].length > 0, term + ' level ' + level + ' must not be empty');
    for (const [index, q] of bank[term][level].entries()) {
      total++;
      assert.equal(typeof q.q, 'string');
      assert.ok(q.q.trim().length > 0, 'question text must not be empty');
      assert.equal(q.a.length, 4, term + '/' + level + '/' + index + ' must have four options');
      assert.ok(Number.isInteger(q.c) && q.c >= 0 && q.c < q.a.length, 'answer index out of range');
      assert.ok(typeof q.h === 'string' && q.h.trim(), 'hint is required');
      assert.ok(typeof q.e === 'string' && q.e.trim(), 'explanation is required');
      assert.ok(Number.isInteger(q.p) && q.p > 0, 'positive integer points are required');
    }
  }
}
assert.equal(total, 21, 'expected 21 prototype questions until the content set is expanded');
assert.match(html, /localStorage\\.setItem\\("kk-math-progress-v2"/, 'progress persistence must remain enabled');
assert.match(html, /const firstSolve=!solved\\.has\\(item\\.key\\)/, 'first-solve guard must prevent duplicate rewards');
console.log('OK: application JavaScript syntax and 21 question records validated.');
