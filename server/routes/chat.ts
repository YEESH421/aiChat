import { streamText, convertToModelMessages } from 'ai';
import type { UIMessage } from 'ai';
import { anthropic } from '@ai-sdk/anthropic';
import { Router } from 'express';
import type { Request, Response } from 'express';

export const chatRouter = Router();

chatRouter.post('/chat', async (req: Request, res: Response) => {
  try {
    const { messages } = req.body as { messages: UIMessage[] };

    if (!Array.isArray(messages)) {
      res.status(400).json({ error: 'Invalid request.', code: 'bad_request' });
      return;
    }

    const result = streamText({
      model: anthropic('claude-sonnet-4-6'),
      messages: await convertToModelMessages(messages),
    });

    result.pipeUIMessageStreamToResponse(res);
  } catch (err: unknown) {
    if (res.headersSent) return;

    const error = err as { status?: number; message?: string };

    if (error.status === 429) {
      res.status(429).json({ error: 'Too many requests. Please wait a moment.', code: 'rate_limit' });
    } else if (error.status === 400 || error.message?.includes('context_length_exceeded')) {
      res.status(400).json({ error: 'Conversation too long. Start a new chat.', code: 'context_length' });
    } else {
      console.error('Chat error:', err);
      res.status(500).json({ error: 'Something went wrong. Please try again.', code: 'unknown' });
    }
  }
});
