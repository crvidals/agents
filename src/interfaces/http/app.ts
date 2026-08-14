import express from 'express';
import type { Express } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { ChatAgentOption } from './chat.controller.js';
import { ChatController } from './chat.controller.js';
import { createChatRouter } from './chat.routes.js';

const LOCALHOST_ORIGIN_PATTERN = /^http:\/\/localhost(:\d+)?$/;

/**
 * Builds and configures the Express application.
 *
 * It wires JSON parsing, CORS for local development, the chat router and the
 * static frontend, and it is intentionally free of business logic.
 *
 * @param agentOptions - The selectable agents exposed through the chat API.
 * @returns A configured Express application.
 */
export function createApp(agentOptions: readonly ChatAgentOption[]): Express {
  const app = express();

  app.use(express.json());

  app.use((req, res, next) => {
    const origin = req.headers.origin;

    if (origin !== undefined && LOCALHOST_ORIGIN_PATTERN.test(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
    }

    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
      res.sendStatus(204);
      return;
    }

    next();
  });

  const controller = new ChatController(agentOptions);
  app.use(createChatRouter(controller));

  const publicDir = path.join(
    path.dirname(fileURLToPath(import.meta.url)),
    '..',
    '..',
    '..',
    'public',
  );
  app.use(express.static(publicDir));

  return app;
}