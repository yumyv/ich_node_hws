// Задание 1. Наследование и переопределение метода
class Animal {
  constructor(public name: string, public species: string) {}

  sound(): void {
    console.log('The animal makes a sound');
  }
}

class Dog extends Animal {
  constructor(name: string, public breed: string) {
    super(name, 'Dog');
  }

  override sound(): void {
    console.log('The dog barks');
  }
}

const animal = new Animal('Leo', 'Lion');
const dog = new Dog('Sharik', 'Labrador');

animal.sound();
dog.sound();

// Задание 2. Общий счётчик книг
class Library {
  static totalBooks: number = 0;

  addBook(): void {
    Library.totalBooks++;
  }
}

const cityLibrary = new Library();
const schoolLibrary = new Library();

console.log(Library.totalBooks);

cityLibrary.addBook();
console.log(Library.totalBooks);

schoolLibrary.addBook();
console.log(Library.totalBooks);

cityLibrary.addBook();
console.log(Library.totalBooks);

// Задание 3. Конструктор класса-наследника
class Vehicle {
  constructor(public make: string, public model: string) {}
}

class Motorcycle extends Vehicle {
  constructor(make: string, model: string, public type: string) {
    super(make, model);
  }
}

const motorcycle = new Motorcycle('Yamaha', 'ABC-A1', 'Sport');

console.log(motorcycle.make, motorcycle.model, motorcycle.type);
