import fs from 'node:fs';

export const logMessage = message => {
  fs.appendFile('log.txt', `${message}\n`, error => {
    if (error) {
      console.error(error);
    }
  });
};

