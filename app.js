'use strict';

const http = require('http');

const port = process.env.PORT || 8080;
const appName = process.env.APP_NAME || 'hello-world';
const namespace = process.env.NAMESPACE || 'app-dev';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(`Hello from ${appName} in ${namespace}\n`);
});

server.listen(port, () => {
  console.log(`listening on ${port}`);
});
