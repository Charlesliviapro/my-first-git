// 1 Convert state abbreviations to uppercase
const lcStates = ['md', 'va', 'wv'];

const ucStates = lcStates.map((element) => {
  return element.toUpperCase();
});

console.log(ucStates);
// ['MD', 'VA', 'WV']

// 2 Convert gallons to liters
const gallons1 = [1.2, 4.5, 3.2];

const liters1 = gallons1.map((element) => {
  return element * 3.8;
});

console.log(liters1);
// [4.56, 17.1, 12.16]

// 3 Convert ratios to percentages
const ratios = [0.79, 0.88, 0.68, 0.95];

const percentages = ratios.map((element) => {
  return `${element * 100}%`;
});

console.log(percentages);
// ['79%', '88%', '68%', '95%']

// 4 Convert liters to gallons
const litersArray = [4.5, 7.6, 3.8];

const gallonsArray = litersArray.map((element) => {
  return element / 3.8;
});

console.log(gallonsArray);
// [1.184..., 2, 1]

// 5 Convert liters to gallons (again, different values)
const liters2 = [13.2, 24.5, 13.2];

const gallons2 = liters2.map((element) => {
  return element / 3.8;
});

console.log(gallons2);
// [3.473..., 6.447..., 3.473...]

// 6 Transform each flavor and return an HTML option
const flavors = ['chocolate', 'vanilla', 'strawberry'];

const options = flavors.map((element) => {
  return `<option>${element}</option>`;
});

console.log(options);
// ['<option>chocolate</option>', '<option>vanilla</option>', '<option>strawberry</option>']
