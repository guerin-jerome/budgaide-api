import { Hono } from 'hono';
import { logger } from 'hono/logger';
import { checkReferer } from "./middlewares/checkReferer.js";

const app = new Hono();

// Middleware: Logging
export const customLogger = (message: string, ...rest: string[]) => {
  console.log(message, ...rest);
};

app.use(logger(customLogger));

// Middleware: Checking referer
app.use(checkReferer);

// Handlers
app.get('/api/infos', (context) => {
  return context.json({ text: 'Hello world !' });
});

export default app;
