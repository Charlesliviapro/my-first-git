// Lesson 2 - find, some, every, includes - Books and libraries
const books = [
  { id: 1, title: 'Atomic Habits', available: true },
  { id: 2, title: 'Dune', available: false },
  { id: 3, title: 'The Hobbit', available: true },
];

const bookTwo = books.find((book) => book.id === 2);
const missing = books.find((book) => book.id === 99);
const anyAvailable = books.some((book) => book.available === true);
const allAvailable = books.every((book) => book.available === true);
const genres = ['Fantasy', 'Science Fiction', 'History'];
const hasHistory = genres.includes('History');

console.log(bookTwo);
console.log(missing);
console.log(anyAvailable);
console.log(allAvailable);
console.log(hasHistory);
