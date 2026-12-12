// 1 - Only expensive products, then show their names
const products = [
  { name: 'Laptop', price: 1200 },
  { name: 'Mouse', price: 25 },
  { name: 'Keyboard', price: 80 },
  { name: 'Monitor', price: 300 },
];

// Step 1: filter price > 100
// Step 2: map to just the name
const expensiveNames = products
  .filter((product) => product.price > 100)
  .map((product) => product.name);

console.log(expensiveNames);
// What do you expect? ['Laptop', 'Monitor']

// 2 - Only completed todos, then make <li> for them
const todos = [
  { task: 'Learn map', done: true },
  { task: 'Learn filter', done: true },
  { task: 'Build project', done: false },
];

const doneList = todos
  .filter((todo) => todo.done === true)
  .map((todo) => `<li>${todo.task} ✅</li>`);

console.log(doneList);

// 3 - Adults only, then greet them
const people = [
  { name: 'Kelvin', age: 20 },
  { name: 'Livia', age: 17 },
  { name: 'Charles', age: 25 },
  { name: 'Mia', age: 15 },
];

const adultGreetings = people
  .filter((person) => person.age >= 18)
  .map((person) => `Hello ${person.name}, you are ${person.age}`);

console.log(adultGreetings);

// 4 - CHALLENGE: Prices with discount
// Only products under $100, then apply 10% discount
const shop = [
  { name: 'Shirt', price: 50 },
  { name: 'Shoes', price: 120 },
  { name: 'Hat', price: 30 },
  { name: 'Jacket', price: 200 },
];

const discounted = shop
  .filter((item) => item.price < 100)
  .map((item) => {
    return {
      name: item.name,
      oldPrice: item.price,
      newPrice: item.price * 0.9,
    };
  });

console.log(discounted);

// 5 - SUPER CHALLENGE: Your own
// Make an array of your favourite flavours with prices,
// filter the cheap ones, map them to a string like:
// "chocolate - $5"
