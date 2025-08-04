import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { contextStorage } from 'hono/context-storage';
import { cors } from 'hono/cors';

setInterval(() => {
  const before = process.memoryUsage().heapUsed / 1024 / 1024;
  global.gc?.();
  const after = process.memoryUsage().heapUsed / 1024 / 1024;
  console.log({ before: before.toFixed(2), after: after.toFixed(2) });
}, 1_000);

const app = new Hono()
const app2 = new Hono();

app.use(contextStorage());
app.use(cors());

app.get('/', (c) => {
  c.set('hello', 'world');
  return c.text('Hello Hono!')
})

app2.get('/hello', (c) => {
  return c.text('test');
})

app.route('/app2', app2);

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
