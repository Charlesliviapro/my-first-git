function sumTotal(a, b) {
  return a + b;
}

let shirt = 1000;
let shoes = 2500;
let hat = 500;

let total = sumTotal(shirt, shoes);
total = sumTotal(total, hat);

console.log('Your checkout total is: ' + total);
