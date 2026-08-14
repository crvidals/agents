import { Router } from 'express';
import type { ChatController } from './chat.controller.js';

/**
 * Exposes the HTTP routes of the chat playground.
 */
export function createChatRouter(controller: ChatController): Router {
  const router = Router();

  router.post('/api/chat', (req, res) => {
    void controller.handle(req, res);
  });

  return router;
}