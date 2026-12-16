import http from 'node:http';
import fs from 'node:fs';

const server = http.createServer((req, res) => {
  try {
    throw new Error('Test server error');
  } catch (error) {
    fs.appendFile('errors.log', `${error.message}\n`, (err) => {
      if (err) {
        console.error(err);
      }
    });

    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Internal Server Error');
  }
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
