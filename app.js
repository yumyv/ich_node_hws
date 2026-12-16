import express from 'express';
import { createServer } from 'node:http';
import { Server } from 'socket.io';

const app = express();
const server = createServer(app);
const io = new Server(server);
const PORT = 3000;

app.use(express.static('public'));

io.on('connection', socket => {
  console.log('User connected:', socket.id);

  socket.on('message', message => {
    if (typeof message !== 'string' || !message.trim()) return;

    const text = message.trim();
    console.log(`Message from ${socket.id}: ${text}`);

    socket.emit('confirmation', text);
    socket.broadcast.emit('message', text);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
