// Задание 1. Общая стоимость со скидкой в процентах
const calculateTotal = (price: number, quantity: number, discount: number = 0): number => {
  const total = price * quantity;
  return total - (total * discount) / 100;
};

console.log(calculateTotal(100, 3));
console.log(calculateTotal(100, 3, 10));

// Задание 2. Union-типы
let id: string | number = 'abc123';

const displayId = (id: string | number): void => {
  if (typeof id === 'string') {
    console.log(`ID: ${id.toUpperCase()}`);
  } else {
    console.log(`ID: ${id * 10}`);
  }
};

displayId(id);
id = 42;
displayId(id);

// Задание 3. Фильтрация заказов по статусу
type OrderStatus = 'pending' | 'shipped' | 'delivered';

interface Order {
  orderId: string;
  amount: number;
  status: OrderStatus;
}

const orders: Order[] = [
  { orderId: 'A101', amount: 150, status: 'pending' },
  { orderId: 'A102', amount: 80, status: 'shipped' },
  { orderId: 'A103', amount: 200, status: 'delivered' },
  { orderId: 'A104', amount: 60, status: 'pending' },
];

const filterOrdersByStatus = (orders: Order[], status: OrderStatus): Order[] => {
  return orders.filter(order => order.status === status);
};

console.log(filterOrdersByStatus(orders, 'pending'));

// Задание 4. Обновление количества товаров на складе
type ProductInfo = [name: string, price: number, quantity: number];

interface Inventory {
  [name: string]: number;
}

const inventory: Inventory = { Laptop: 5 };
const productInfo: ProductInfo = ['Laptop', 999, 3];

const updateStock = (inventory: Inventory, productInfo: ProductInfo): Inventory => {
  const [name, , quantity] = productInfo;
  const currentStock = inventory[name] ?? 0;
  inventory[name] = currentStock + quantity;
  return inventory;
};

console.log(updateStock(inventory, productInfo));
console.log(updateStock(inventory, ['Mouse', 25, 10]));
