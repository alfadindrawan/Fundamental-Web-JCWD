/*
Write a code to check whether the number is odd or even
○ Example: 25 → odd number, 2 → even number
Write a code to check whether the number is prime number or not
○ Example: 7 → 7 is a prime number
○ Example: 6 → 6 is not a prime number
Write a code to find the sum of the numbers 1 to N
○ Example: 5 → 1 + 2 + 3 + 4 + 5 = 15
○ Example: 3 → 1 + 2 + 3 = 6
Write a code to find factorial of a number
○ Example: 4! → 4 x 3 x 2 x 1 = 24
○ Example: 6! → 6 x 5 x 4 x 3 x 2 x 1 = 720
Write a code to print the first N fibonacci numbers
○ Example: 15 → 610
*/

// Soal 1
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 1) {
    console.log(`${i} odd even`);
  } else {
    console.log(`${i} even number`);
  }
}

console.log("Nomor 1");

// Soal 2
let n = 7;
let prima = n > 1;

for (let i = 2; i * i <= n; i++) {
  if (n % i === 0) {
    prima = false;
    console.log(`is a prime number`);
    break;
  } else {
    console.log(`is not a prime number`);
  }
}

console.log("Nomor 2");

// Soal 3
let m = 5;
let total = 0;

for (let i = 1; i <= m; i++) {
  total += i;
}

console.log(total);

console.log("Nomor 3");

// Soal 4
let a = 5;
let faktorial = 1;

for (let i = 2; i <= a; i++) {
  faktorial *= i;
  console.log(faktorial);
}

console.log("Nomor 4");

// Soal 5
let number = 15;
let y = 0;
let z = 1;

for (let i = 0; i < number; i++) {
  console.log(y);
  let lanjut = y + z;
  y = z;
  z = lanjut;
}

console.log("Nomor 5");

