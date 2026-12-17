import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createApp } from '../src/server.js';

const app = createApp({ version: 'v1.0.0', environment: 'test' });
let base;
before(async () => {
  await new Promise((resolve) => app.listen(0, resolve));
  base = `http://localhost:${app.address().port}`;
});
after(() => app.close());

const get = async (path, init) => {
  const response = await fetch(`${base}${path}`, init);
  return { status: response.status, body: await response.json() };
};

test('health and version', async () => {
  assert.deepEqual((await get('/health')).body, { status: 'ok' });
  assert.deepEqual((await get('/version')).body, { version: 'v1.0.0', environment: 'test' });
});

test('lists the plants', async () => {
  const { status, body } = await get('/api/plants');
  assert.equal(status, 200);
  assert.ok(body.plants.length >= 6);
});

test('one plant by id, 404 otherwise', async () => {
  assert.equal((await get('/api/plants/aloe')).body.name, 'Aloe vera');
  assert.equal((await get('/api/plants/nope')).status, 404);
  assert.equal((await get('/nope')).status, 404);
});

test('only GET is accepted', async () => {
  assert.equal((await get('/api/plants', { method: 'POST' })).status, 405);
});
