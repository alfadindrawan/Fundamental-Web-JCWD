// LOOPING ARRAY

// Looping For --> Perulangan biasa
const fruits = ["Anggur", "Jeruk", "Nanas"];
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
console.log(">>for..of<<");

// for...of --> Looping for
const drinks = ["Es Teh", "Es Jeruk", "Es Mangga"];
for (let item of drinks) {
  console.log(item);
}
console.log(">>forEach<<");

// forEach --> Tidak dapat mengembalikan/return nilai
const numbers = [100, 200, 300, 400];
numbers.forEach((item, index) => {
  console.log(item);
  console.log(index);
});

console.log(">>Map<<");

// .map --> Digunakan untuk mengembalikan/return nilai baru atau membuat
const newNumbers = numbers.map((item, index) => {
  return item * 2;
});
console.log(newNumbers);

console.log(">>Filter<<");
// filter
const alphabets = ["1", "2", "3", "4"];
const filterAlphabets = alphabets.filter((item, index) => {
  if (item === "3") return item;
});
console.log(filterAlphabets);


