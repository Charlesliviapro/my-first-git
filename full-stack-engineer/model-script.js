// 1 Convert state abbreviations to uppercase
const lcStates = ['md', 'va', 'wv'];

const ucStates = lcStates.map((element) => {
  return element.toUpperCase();
});

console.log(ucStates);

// 2 Convert gallons to liters
//Since 1 gallon equals 3.8 liters, multiply each value by 3.8.
const gallons = [1.2, 4.5, 3.2];

const liters = gallons.map((element) => {
  return element * 3.8;
});

console.log(liters);

// 3 Convert ratios to percentages
const ratios = [0.79, 0.88, 0.68, 0.95];

const percentages = ratios.map((element) => {
  return `${element * 100}%`;
});

console.log(percentages);

// 4 Convert liters to gallons

// Example array of liters
const litersArray = [4.5, 7.6, 3.8];

const gallonsArray = litersArray.map((element) => {
  return element / 3.8;
});

console.log(gallonsArray);

// 5 Convert liters to gallons
// Since 1 gallon equals 3.8 liters, divide each liter value by 3.8.
const liters = [13.2, 24.5, 13.2];

const gallons = liters.map((element) => {
  return element / 3.8;
});

console.log(gallons);

// 6 Transform each flavor and return an HTML option
//Since the resulting variable is named options, we can transform each flavor into an HTML <option> string:
const flavors = ['chocolate', 'vanilla', 'strawberry'];

const options = flavors.map((element) => {
  return `<option>${element}</option>`;
});

console.log(options);
