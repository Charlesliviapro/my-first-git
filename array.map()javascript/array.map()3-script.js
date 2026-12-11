// 1 - Add tax to prices
// Add 20% tax to each price
const prices = [10, 25, 50, 100];

const pricesWithTax = prices.map((price) => {
  return price * 1.2;
});

console.log(pricesWithTax);
// What do you expect? [12, 30, 60, 120]

// 2 - Make greetings from names
const names = ['kelvin', 'livia', 'charles'];

const greetings = names.map((name) => {
  return `Hello, ${name}!`;
});

console.log(greetings);

// 3 - Celsius to Fahrenheit
// Formula: (C * 9/5) + 32
const celsius = [0, 20, 30, 100];

const fahrenheit = celsius.map((temp) => {
  return (temp * 9) / 5 + 32;
});

console.log(fahrenheit);

// 4 - Build <li> list items (like your <option> one, but for a list)
const todos = ['Learn map', 'Push to GitHub', 'Build a project'];

const listItems = todos.map((todo) => {
  return `<li>${todo}</li>`;
});

console.log(listItems);

// 5 - CHALLENGE: Turn words into objects
// This is what real apps do all the time
const flavors = ['chocolate', 'vanilla', 'strawberry'];

const flavorObjects = flavors.map((flavor) => {
  return {
    name: flavor,
    length: flavor.length,
    upper: flavor.toUpperCase(),
  };
});

console.log(flavorObjects);
