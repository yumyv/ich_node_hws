// Задание 1. Абстрактный класс Animal
abstract class Animal {
  abstract makeSound(): string;
}

class Dog extends Animal {
  makeSound(): string {
    return 'Bark';
  }
}

class Cat extends Animal {
  makeSound(): string {
    return 'Meow';
  }
}

const animals: Animal[] = [new Dog(), new Cat()];

animals.forEach(animal => console.log(animal.makeSound()));

// Задание 2. Абстрактный класс ColoredShape
abstract class Shape {
  abstract name: string;
  abstract calculateArea(): number;
}

abstract class ColoredShape extends Shape {
  abstract color: string;
}

class ColoredCircle extends ColoredShape {
  name = 'Circle';

  constructor(public radius: number, public color: string) {
    super();
  }

  calculateArea(): number {
    return Math.PI * this.radius ** 2;
  }
}

class ColoredRectangle extends ColoredShape {
  name = 'Rectangle';

  constructor(public width: number, public height: number, public color: string) {
    super();
  }

  calculateArea(): number {
    return this.width * this.height;
  }
}

const shapes: ColoredShape[] = [
  new ColoredCircle(5, 'blue'),
  new ColoredRectangle(4, 6, 'black'),
];

shapes.forEach(shape => {
  console.log(`${shape.name}: цвет — ${shape.color}, площадь — ${shape.calculateArea().toFixed(2)}`);
});

// Задание 3. Абстрактный класс Appliance
abstract class Appliance {
  abstract turnOn(): void;
  abstract turnOff(): void;
}

class WashingMachine extends Appliance {
  turnOn(): void {
    console.log('Стиральная машина включена');
  }

  turnOff(): void {
    console.log('Стиральная машина выключена');
  }
}

class Refrigerator extends Appliance {
  turnOn(): void {
    console.log('Холодильник включён');
  }

  turnOff(): void {
    console.log('Холодильник выключен');
  }
}

const appliances: Appliance[] = [new WashingMachine(), new Refrigerator()];

appliances.forEach(appliance => {
  appliance.turnOn();
  appliance.turnOff();
});

// Задание 4. Абстрактный класс Account
abstract class Account {
  protected balance: number = 0;

  abstract deposit(amount: number): void;
  abstract withdraw(amount: number): void;

  getBalance(): number {
    return this.balance;
  }

  protected checkAmount(amount: number): void {
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new Error('Сумма должна быть положительным числом');
    }
  }

  protected debit(amount: number): void {
    if (amount > this.balance) {
      throw new Error('Недостаточно средств');
    }

    this.balance -= amount;
  }
}

class SavingsAccount extends Account {
  constructor(public readonly interestRate: number) {
    super();
    if (!Number.isFinite(interestRate) || interestRate < 0) {
      throw new Error('Некорректная процентная ставка');
    }
  }

  deposit(amount: number): void {
    this.checkAmount(amount);
    this.balance += amount;
  }

  withdraw(amount: number): void {
    this.checkAmount(amount);
    this.debit(amount);
  }

  addInterest(): void {
    this.balance += (this.balance * this.interestRate) / 100;
  }
}

class CheckingAccount extends Account {
  constructor(public readonly fee: number) {
    super();
    if (!Number.isFinite(fee) || fee < 0) {
      throw new Error('Некорректная комиссия');
    }
  }

  deposit(amount: number): void {
    this.checkAmount(amount);
    this.balance += amount;
  }

  withdraw(amount: number): void {
    this.checkAmount(amount);
    this.debit(amount + this.fee);
  }
}

const savings = new SavingsAccount(5);
savings.deposit(1000);
console.log('Накопительный счёт после пополнения:', savings.getBalance());
savings.withdraw(200);
console.log('После снятия 200:', savings.getBalance());
savings.addInterest();
console.log('После начисления 5% на остаток:', savings.getBalance());

const checking = new CheckingAccount(2);
checking.deposit(1000);
console.log('Текущий счёт после пополнения:', checking.getBalance());
checking.withdraw(200);
console.log('После снятия 200 с комиссией 2:', checking.getBalance());

// Задание 5. Абстрактный класс Media
abstract class Media {
  abstract play(): void;
}

class Audio extends Media {
  play(): void {
    console.log('Playing audio');
  }
}

class Video extends Media {
  play(): void {
    console.log('Playing video');
  }
}

const media: Media[] = [new Audio(), new Video()];

media.forEach(item => item.play());
