import { EventEmitter } from 'node:events';

const emitter = new EventEmitter();

const sendMessage = (user, message, emitter) => {
  emitter.emit('message', user, message);
};

emitter.on('message', (user, message) => {
  console.log(`${user}: ${message}`);
});

sendMessage('Alex', 'Hello!', emitter);
sendMessage('John', 'How are you?', emitter);
sendMessage('Alex', 'I am fine, thanks!', emitter);
sendMessage('Max', 'Hello everyone!', emitter);
