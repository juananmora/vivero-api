import { createApp } from './server.js';

const port = Number(process.env.PORT ?? 3000);
createApp({ version: process.env.APP_VERSION, environment: process.env.APP_ENV }).listen(port, () =>
  console.log(`vivero-api on :${port}`),
);
