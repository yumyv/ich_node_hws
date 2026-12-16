import express, { Application, Request, Response } from 'express';

interface MessageBody {
  name: string;
  message: string;
}

const app: Application = express();
const port = 3000;

app.use(express.json());

app.get('/', (req: Request, res: Response): void => {
  res.type('text/plain').send('Привет, это GET запрос!');
});

app.post('/', (req: Request<{}, string, MessageBody>, res: Response<string>): void => {
  const { name, message } = req.body ?? {};

  res.type('text/plain');

  if (typeof name !== 'string' || !name.trim() ||
      typeof message !== 'string' || !message.trim()) {
    res.status(400).send('Укажи имя и сообщение');
    return;
  }

  res.send(`Привет, ${name}! Ты отправил сообщение: "${message}"`);
});

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});
