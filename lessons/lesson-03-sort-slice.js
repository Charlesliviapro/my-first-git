// Lesson 3 - sort and slice - Sports leaderboard
const players = [
  { name: 'Ana', points: 42 },
  { name: 'Ben', points: 75 },
  { name: 'Cleo', points: 60 },
  { name: 'Dan', points: 9 },
  { name: 'Eve', points: 100 },
];

const ranked = [...players].sort((a, b) => b.points - a.points);
const topThree = ranked.slice(0, 3);
const topNames = topThree.map((player) => player.name);

console.log(topNames);
console.log(players[0].name);
console.log([10, 9, 1, 100].sort());
