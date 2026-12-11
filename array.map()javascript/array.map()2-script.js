// JavaScript array transformations: beginner to advanced
// Run this file in a terminal with: node playground/map-lesson.js
//
// The idea: map() visits each item in an array and creates a NEW array.
// Pseudocode:
// 1. Take one item from the original array.
// 2. Transform it in the callback (the function passed to map).
// 3. Return the transformed value for the new array.
// 4. Repeat for every item.
//
// map() does not change the original array by itself. Each returned value
// becomes an item in the new array, which normally has the same length.

console.log('--- Beginner: the callback and return ---');

// 1. Convert state abbreviations to uppercase.
const lcStates = ['md', 'va', 'wv'];
const ucStates = lcStates.map((element) => {
  // element is one state at a time: 'md', then 'va', then 'wv'.
  return element.toUpperCase();
});
console.log('Uppercase states:', ucStates); // ['MD', 'VA', 'WV']
console.log('Original states:', lcStates); // Still ['md', 'va', 'wv']

// 2. Convert gallons to liters using the requested approximate factor.
// 1 US liquid gallon is approximately 3.785 liters; 3.8 is a simpler estimate.
const litersPerGallon = 3.8;
const gallons1 = [1.2, 4.5, 3.2];
const liters1 = gallons1.map((element) => {
  return element * litersPerGallon;
});
// Values are approximately [4.56, 17.1, 12.16]. Computers cannot represent
// every decimal exactly, so the console may show 17.099999999999998.
console.log('Estimated liters:', liters1);

// 3. Convert ratios to percentage strings using a template literal.
// Backticks and ${...} let us insert a computed value into a string.
const ratios = [0.79, 0.88, 0.68, 0.95];
const percentages = ratios.map((element) => {
  return `${element * 100}%`;
});
console.log('Percentages:', percentages); // ['79%', '88%', '68%', '95%']

// 4 and 5. Convert liters back to estimated gallons.
// A named function is useful when the same transformation is used more than once.
function litersToGallons(liters) {
  return liters / litersPerGallon;
}

const litersArray = [4.5, 7.6, 3.8];
const gallonsArray = litersArray.map(litersToGallons);
console.log('Estimated gallons:', gallonsArray); // approximately [1.184, 2, 1]

const liters2 = [13.2, 24.5, 13.2];
const gallons2 = liters2.map(litersToGallons);
console.log('More estimated gallons:', gallons2); // approximately [3.474, 6.447, 3.474]

// 6. Transform each flavor into an HTML option string.
// These values are fixed and trusted. Do not insert untrusted text as HTML:
// create DOM elements and set their textContent instead.
const flavors = ['chocolate', 'vanilla', 'strawberry'];
const options = flavors.map((element) => {
  return `<option>${element}</option>`;
});
console.log('Option strings:', options);

console.log('\n--- Intermediate: concise callbacks and indexes ---');

// When an arrow function has one expression, it can return it implicitly.
// These two forms have the same result:
//   item => { return item.toUpperCase(); }
//   item => item.toUpperCase()
const shortUppercase = lcStates.map((state) => state.toUpperCase());
console.log('Short uppercase version:', shortUppercase);

// map also supplies the index: the item's position, starting at 0.
const numberedFlavors = flavors.map((flavor, index) => {
  return `${index + 1}. ${flavor}`;
});
console.log('Numbered flavors:', numberedFlavors);

// JavaScript numbers can have tiny floating-point errors. toFixed(2) formats
// a number as a STRING with two decimal places; it does not change the original.
const formattedGallons = gallonsArray.map((gallons) => gallons.toFixed(2));
console.log('Gallons formatted to two decimals:', formattedGallons);

console.log('\n--- Advanced: objects and chaining ---');

// Imagine a small LIVIAPRO catalog. map can return a new object for each item.
const products = [
  { name: 'Notebook', price: 10, inStock: true },
  { name: 'Pen', price: 2, inStock: false },
  { name: 'Backpack', price: 30, inStock: true },
];

// filter selects items first; map then transforms the selected items.
// The spread syntax (...product) copies the original object's properties.
const availableProducts = products
  .filter((product) => product.inStock)
  .map((product) => ({
    ...product,
    priceAfterDiscount: product.price * 0.9,
  }));
console.log('In-stock products with 10% discount:', availableProducts);
console.log('Original products:', products); // No discount property was added.

// Common mistake: with { } in an arrow function, you need an explicit return.
// For example, [1, 2].map(n => { n * 2; }) produces [undefined, undefined].
// Use n => { return n * 2; } or the shorter n => n * 2 instead.
