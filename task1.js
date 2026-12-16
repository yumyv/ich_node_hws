import fs from 'node:fs';

fs.mkdir('myFolder', error => {
  if (error) {
    console.error(error);
    return;
  }

  console.log('Folder created successfully');

  fs.rmdir('myFolder', error => {
    if (error) {
      console.error(error);
      return;
    }

    console.log('Folder deleted successfully');
  });
});