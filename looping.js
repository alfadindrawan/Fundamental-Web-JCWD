// LOOPING -> Perulangan

// FOR LOOP
for (let i = 0; i <= 10; i++) {
  console.log("Hello");
}

console.log("==");

for (let y = 1; y < 20; y++) {
  console.log(y);
//   console.log(`${y} Hello World`);
}

console.log("==");

for (let i = 0; i <= 10; i+=3) {
  console.log(i);
}

console.log("==");

for (let i = 2; i <= 20; i*=2) {
  console.log(i);
}

// WHILE LOOP
let i=0;
while (i<5) {
  console.log('Hello');
  i++
}

console.log("==");

// DO WHILE
let z = 1;
do {
  console.log(`Purwadhika`);
  z++
} while (z<10);

console.log("==");

// BREAK --> Menghentikan looping
// CONTINUE --> Melewati 1x looping

// BREAK 
for (let i = 3; i < 10; i++) {
  if(i===7) break;
  console.log(i);
}

console.log("==");

// CONTINUE
for (let i = 3; i < 10; i++) {
  if(i===5) continue;
  console.log(i);
}

// CHALLENGE
let nama = "indrawan"
for (let y = 0; y < nama.length; y++) {
  console.log(nama[y]);
}

// Mencari indexOf
/*
  input:
  const randomStr = "belajar"
  const findCtr = "l"

  output: 2

*/
console.log("==");


  let randomStr = "belajar";
  let findCtr = "a";
  
  for (let i = 0; i < randomStr.length; i++) {
    if (randomStr[i] === findCtr) {
      console.log(`Index Ke-${i}`);
      break;
    }
  }