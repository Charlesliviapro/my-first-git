// Lesson 1 - array.reduce() - Banking and personal budgets
const transactions = [
  { description: 'Salary', amount: 2000 },
  { description: 'Rent', amount: -800 },
  { description: 'Groceries', amount: -150 },
  { description: 'Freelance', amount: 300 },
];

const balance = transactions.reduce((runningTotal, transaction) => {
  return runningTotal + transaction.amount;
}, 0);

console.log(balance);

