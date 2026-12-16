// Задание 1. Последовательное выполнение промисов
const loadUser = (): Promise<string> => {
  return new Promise(resolve => {
    setTimeout(() => resolve('Пользователь загружен'), 1000);
  });
};

const loadOrders = (): Promise<string> => {
  return new Promise(resolve => {
    setTimeout(() => resolve('Заказы загружены'), 500);
  });
};

const loadPayments = (): Promise<string> => {
  return new Promise(resolve => {
    setTimeout(() => resolve('Платежи загружены'), 300);
  });
};

const runSequentially = async (): Promise<void> => {
  const user = await loadUser();
  console.log(user);

  const orders = await loadOrders();
  console.log(orders);

  const payments = await loadPayments();
  console.log(payments);
};

// Задание 2. Параллельная обработка строк
const toUpperCaseAsync = (text: string): Promise<string> => {
  return new Promise(resolve => {
    setTimeout(() => resolve(text.toUpperCase()), 500);
  });
};

const processStrings = async (strings: string[]): Promise<void> => {
  const results = await Promise.all(strings.map(toUpperCaseAsync));
  console.log(results);
};

// Задание 3. Обработка ошибки в Promise.all
const loadWithError = (): Promise<string> => {
  return new Promise((_, reject) => {
    setTimeout(() => reject('Не удалось загрузить заказы'), 400);
  });
};

const handleParallelError = async (): Promise<void> => {
  try {
    const results = await Promise.all([
      loadUser(),
      loadWithError(),
      loadPayments(),
    ]);

    console.log(results);
  } catch (error) {
    console.log('Ошибка:', error);
  }
};

// Задание 4. Динамическое время выполнения
const processDelays = async (delays: number[]): Promise<void> => {
  const promises = delays.map(delay => {
    return new Promise<number>(resolve => {
      setTimeout(() => resolve(delay), delay);
    });
  });

  const results = await Promise.all(promises);
  console.log('Задержки в мс:', results);
};

const main = async (): Promise<void> => {
  console.log('Задание 1');
  await runSequentially();

  console.log('Задание 2');
  await processStrings(['hello', 'world', 'typescript']);

  console.log('Задание 3');
  await handleParallelError();

  console.log('Задание 4');
  await processDelays([1000, 300, 500]);
};

main();
