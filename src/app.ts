// Задание 1. Пересечение типов
type Admin = {
  name: string;
  permissions: string[];
};

type User = {
  name: string;
  email: string;
};

type AdminUser = Admin & User;

const adminUser: AdminUser = {
  name: 'Юрий',
  permissions: ['read', 'write'],
  email: 'yurii@example.com',
};

console.log(adminUser);

// Задание 2. Вложенный объект и опциональное поле
interface Car {
  make: string;
  model: string;
  engine: {
    type: string;
    horsepower: number;
  };
  year?: number;
}

const car: Car = {
  make: 'Toyota',
  model: 'Corolla',
  engine: {
    type: 'gas',
    horsepower: 160,
  },
  year: 2010,
};

const printCarInfo = (car: Car): void => {
  const { make, model, engine, year } = car;
  console.log(`Автомобиль: ${make} ${model}`);
  console.log(`Двигатель: ${engine.type}, ${engine.horsepower} л. с.`);
  console.log(`Год выпуска: ${year ?? 'не указан'}`);
};

printCarInfo(car);

// Задание 3. Интерфейс функции расчёта скидки
interface Product {
  name: string;
  price: number;
}

interface CalculateDiscount {
  (product: Product, discount: number): number;
}

const calculateDiscount: CalculateDiscount = (product, discount) => {
  return product.price - (product.price * discount) / 100;
};

const product: Product = { name: 'Ноутбук', price: 800 };

console.log(calculateDiscount(product, 15));

// Задание 4. Массив зарплат сотрудников
interface Employee {
  name: string;
  salary: number;
}

const employees: Employee[] = [
  { name: 'Anna', salary: 3200 },
  { name: 'Max', salary: 4100 },
  { name: 'Vania', salary: 3700 },
];

const getSalaries = (employees: Employee[]): number[] => {
  return employees.map(employee => employee.salary);
};

console.log(getSalaries(employees));

// Задание 5. Наследование интерфейсов
interface Person {
  firstName: string;
  lastName: string;
}

interface Student extends Person {
  grade: number;
}

const student: Student = {
  firstName: 'Alex',
  lastName: 'Alexov',
  grade: 90,
};

const printStudentInfo = (student: Student): void => {
  const { firstName, lastName, grade } = student;
  console.log(`Студент: ${firstName} ${lastName}, Оценка: ${grade}`);
};

printStudentInfo(student);

// Задание 6. Интерфейс функции с двумя параметрами
interface ConcatStrings {
  (str1: string, str2: string): string;
}

const concatStrings: ConcatStrings = (str1, str2) => str1 + str2;

console.log(concatStrings('hello, ', 'world!'));
console.log(concatStrings('super', 'text'));
