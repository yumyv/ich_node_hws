import fs from 'node:fs/promises';
import 'dotenv/config';

const filename = process.env.FILENAME;

try {
  await fs.writeFile(filename, 'Hello!!!');

  const data = await fs.readFile(filename, 'utf8');

  console.log(data);
} catch (error) {
  console.error(error);
}