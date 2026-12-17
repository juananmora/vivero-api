import { createServer } from 'node:http';
import { findPlant, plants } from './plants.js';

const send = (res, status, body) => {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(JSON.stringify(body));
};

export const createApp = ({ version = '0.0.0', environment = 'local' } = {}) =>
  createServer((req, res) => {
    const { pathname } = new URL(req.url, 'http://localhost');
    if (req.method !== 'GET') return send(res, 405, { error: 'method not allowed' });
    if (pathname === '/health') return send(res, 200, { status: 'ok' });
    if (pathname === '/version') return send(res, 200, { version, environment });
    if (pathname === '/api/plants') return send(res, 200, { plants });
    const match = /^\/api\/plants\/([a-z0-9-]+)$/.exec(pathname);
    const plant = match ? findPlant(match[1]) : null;
    if (plant) return send(res, 200, plant);
    return send(res, 404, { error: 'not found' });
  });
