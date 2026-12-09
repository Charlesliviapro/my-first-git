function sumTotal(price, tax) {
  return price + tax;
}

function multiplyTotal(price, tax) {
  return price * tax;
}

console.log(sumTotal(1000, 250)); // 5250
console.log(sumTotal(10, 2)); // 12

console.log(multiplyTotal(10, 5)); // 50
console.log(multiplyTotal(100, 3)); // 300
console.log(multiplyTotal(10, 10)); // 100
