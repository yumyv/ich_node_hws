// Задание 1. Сумма четных чисел
const sumEvenNumbers = (numbers: number[]): number => {
  return numbers
    .filter(num => num % 2 === 0)
    .reduce((sum, num) => sum + num, 0);
};

console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6]));
console.log(sumEvenNumbers([1, 3, 5]));

// Задание 2. Интерфейс функции
interface StringToBooleanFunction {
  (str: string): boolean;
}

const isEmptyString: StringToBooleanFunction = str => str.length === 0;

console.log(isEmptyString(''));
console.log(isEmptyString('TypeScript'));

// Задание 3. Тип функции сравнения строк
type CompareStrings = (str1: string, str2: string) => boolean;

const compareStrings: CompareStrings = (str1, str2) => str1 === str2;

console.log(compareStrings('Hello', 'Hello'));
console.log(compareStrings('Hello', 'hello'));

// Задание 4. Последний элемент массива
const getLastElement = <T>(items: T[]): T | undefined => {
  return items[items.length - 1];
};

console.log(getLastElement([10, 20, 30]));
console.log(getLastElement(['bread', 'milk', 'avokado']));
console.log(getLastElement([]));

// Задание 5. Массив из трёх элементов одного типа
const makeTriple = <T>(first: T, second: T, third: T): T[] => {
  return [first, second, third];
};

console.log(makeTriple(1, 2, 3));
console.log(makeTriple('A', 'B', 'C'));
