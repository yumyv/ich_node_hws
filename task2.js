import fs from 'node:fs';

fs.writeFile('info.txt', 'Node', error => {
  if (error) {
    console.error(error);
    return;
  }

  console.log('File written successfully');

  fs.readFile('info.txt', 'utf8', (error, data) => {
    if (error) {
      console.error(error);
      return;
    }

    console.log(data);
  });
});
