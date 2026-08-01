const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');

test('returns a JSON 400 response for malformed JSON payloads', async () => {
  const server = app.listen(0);

  try {
    const address = server.address();
    const port = typeof address === 'object' && address ? address.port : address;

    const response = await fetch(`http://127.0.0.1:${port}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{bad json'
    });

    assert.equal(response.status, 400);

    const body = await response.json();
    assert.equal(body.success, false);
    assert.match(body.message, /invalid json/i);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) {
          reject(error);
          return;
        }

        resolve();
      });
    });
  }
});
