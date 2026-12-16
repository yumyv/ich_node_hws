// Задание 1. Функция приветствия
const greetUser = (name: string): void => {
  console.log(`Привет, ${name}!`);
};

greetUser('Юрий');

// Задание 2. Объект в качестве параметра
interface Person {
  name: string;
  age: number;
  city: string;
}

const printPersonInfo = (person: Person): void => {
  const { name, age, city } = person;
  console.log(`Имя: ${name}, Возраст: ${age}, Город: ${city}`);
};

const person: Person = {
  name: 'Алексей',
  age: 25,
  city: 'Берлин',
};

printPersonInfo(person);

// Задание 3. Квадрат числа
const squareNumber = (num: number): number => num * num;

console.log(squareNumber(5));

// Задание 4. Проверка чётности
const isEven = (num: number): boolean => num % 2 === 0;

console.log(isEven(8));
console.log(isEven(7));

// Задание 5. Интерфейс студента
interface Student {
  name: string;
  grade: number;
}

const printStudentInfo = (student: Student): void => {
  const { name, grade } = student;
  console.log(`Студент: ${name}, Оценка: ${grade}`);
};

const student: Student = {
  name: 'Анна',
  grade: 95,
};

printStudentInfo(student);

// Задание 6. Функция с типом void
const logMessage = (message: string): void => {
  console.log(message);
};

logMessage('Сообщение записано в консоль.');
