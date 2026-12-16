import { capitalize, reverseString } from './stringUtils.js';
import { Finance } from './finance.js';
import { UserManagement } from './userManagement.js';
import { generateFibonacci, generatePrimeNumbers } from './sequenceUtils.js';

// Задание 1. Работа со строками
console.log(capitalize('привет'));
console.log(reverseString('Hello'));

// Задание 2. Финансовые операции
const loan = new Finance.LoanCalculator(10000, 12, 12);
const tax = new Finance.TaxCalculator(3000, 15);

console.log('Ежемесячный платёж:', loan.calculateMonthlyPayment().toFixed(2));
console.log('Налог на доход:', tax.calculateTax().toFixed(2));

// Задание 3. Управление правами администратора
const admin = new UserManagement.Admin.AdminUser('Юрий', 'yurii@example.com');

console.log('Начальные права суперадминистратора:', admin.isSuperAdmin);
admin.grantSuperAdmin();
console.log('После выдачи прав:', admin.isSuperAdmin);
admin.revokeSuperAdmin();
console.log('После отзыва прав:', admin.isSuperAdmin);

// Задание 4. Числовые последовательности
console.log('Числа Фибоначчи:', generateFibonacci(21).join(', '));
console.log('Простые числа:', generatePrimeNumbers(19).join(', '));
