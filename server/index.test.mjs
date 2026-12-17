import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { app } from './index.mjs';
let server, base;
before(async () => {
  server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => new Promise(resolve => server.close(resolve)));
test('health endpoint responds', async () => {
  const response = await fetch(`${base}/api/health`);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).provider, 'Groq');
});
for (const body of [{message:''}, {message:'Hello',history:'invalid'}]) {
  test(`rejects invalid chat input ${JSON.stringify(body)}`, async () => {
    const response = await fetch(`${base}/api/chat`, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    assert.equal(response.status,400);
  });
}
