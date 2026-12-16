import http from 'node:http';

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/plain');

  if (!req.headers.authorization) {
    res.statusCode = 401;
    res.end('Unauthorized');
    return;
  }

  res.statusCode = 200;
  res.end('Authorization header received');
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
