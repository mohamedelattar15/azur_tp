const { readFileSync } = require('node:fs');
const { createServer } = require('node:http');
const { join } = require('node:path');

const port = Number(process.env.PORT || 3000);
const publicDirectory = join(__dirname, 'public');

const routes = new Map([
  ['/', ['text/html; charset=utf-8', readFileSync(join(publicDirectory, 'index.html'))]],
  ['/styles.css', ['text/css; charset=utf-8', readFileSync(join(publicDirectory, 'styles.css'))]],
  ['/health', ['application/json; charset=utf-8', JSON.stringify({ status: 'ok' })]]
]);

const server = createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    response.end();
    return;
  }

  const path = request.url.split('?')[0];
  const route = routes.get(path);

  if (!route) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
    return;
  }

  const [contentType, body] = route;
  response.writeHead(200, { 'Content-Type': contentType });
  response.end(body);
});

server.listen(port, '0.0.0.0', () => {
  console.log(`My First Azure Web App is listening on port ${server.address().port}`);
});
