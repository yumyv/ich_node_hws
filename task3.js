import http from 'node:http';

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');

  if (req.method === 'PUT') {
    res.statusCode = 200;
    res.end('PUT');
    return;
  }

  if (req.method === 'DELETE') {
    res.statusCode = 200;
    res.end('DELETE');
    return;
  }

  res.statusCode = 405;
  res.setHeader('Allow', 'PUT, DELETE');
  res.end('Method Not Allowed');
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
