import { Hono } from 'hono';
import { logger } from 'hono/logger';
import { checkReferer } from "./middlewares/checkReferer.js";
import { AccountHandler } from "./handlers/accounts.handler.js";

const app = new Hono();

// Middleware: Logging
export const customLogger = (message: string, ...rest: string[]) => {
  console.log(message, ...rest);
};

app.use(logger(customLogger));

// Middleware: Checking referer
app.use(checkReferer);

// Handlers
app.post('/api/register', AccountHandler.register);
app.post('/api/login', AccountHandler.login);

export default app;
