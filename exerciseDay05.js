// 01.Function to get the lowest, highest and average value in the array
console.log("Soal 1");

function lowHiAvg(nilai) {
  let lowest = nilai[0];
  let highest = nilai[0];
  let avg = 0;

  nilai.forEach((angka) => {
    if (angka < lowest) {
      lowest = angka;
    } else if (angka > highest) {
      highest = angka;
    }
    avg += angka;
  });
  let rata_rata = avg / nilai.length;
  return { rata_rata, highest, lowest };
}

console.log(lowHiAvg([5, 23, 18, 4, 20, 32]));

console.log("cara Kedua");

function findLowHighAvgSort(arr) {
  let numbers = arr.sort((a, b) => a - b);
  let average = arr.reduce(
    (prevValue, currentValue) => prevValue + currentValue,
    0,
  );

  let highest = numbers[numbers.length - 1];
  let lowest = numbers[0];

  let avg = average / numbers.length;

  return `Angka terbesar: ${highest} Angka terkecil: ${lowest} Avg: ${avg}`;
}

console.log(findLowHighAvgSort([12, 30, 5, 6, 8, 10]));

/* 
02. Function that takes an array of words and returns a string by concatenating the words in the array, 
separated by commas and - the last word - by an 'and'
*/
console.log("\n");
console.log("Soal 2");

function separated(nilai) {
  if (nilai.length === 0) return "";
  if (nilai.length === 1) return nilai[0];

  let hasil = "";

  nilai.forEach((item, index) => {
    if (index === nilai.length - 1) {
      hasil += "and " + item;
    } else {
      hasil += item + ",";
    }
  });
  return hasil;
}

console.log(separated(["apel", "orange", "banana", "pepaya"]));

console.log("Cara Kedua");

function concateArrStr(arr) {
  let out = arr.pop();
  let concate = arr.join(",");

  let result = `${concate}, and ${out}`;

  return result;
}
console.log(concateArrStr(["durian", "pir", "mango", "pineaple"]));

// 03. Function from a given array of numbers and return the second smallest number
console.log("\n");
console.log("Soal 3");

function lowestNum(arrs) {
//   let lowest = arrs[0];
  let number = arrs.sort((a, b) => a - b);

  //   arrs.forEach((nilai) => {
  //     if (nilai < lowest) {
  //       lowest = nilai;
  //     }
  //   });
  return number[1];
}

console.log(lowestNum([9, 1, 4, 5, 7, 8]));

// 04. Function to calculate each element in the same position from two arrays of integer
console.log("\n");
console.log("Soal 4");

function calculate(arr1, arr2) {
  let hasil = [];

  arr1.forEach((item, i) => {
    hasil.push(arr1[i] + arr2[i]);
  });

  return hasil;
}

console.log(calculate([2, 2, 3], [3, 2, 1]));

// 05. Function that adds an element to the end of an array
console.log("\n");
console.log("Soal 5");

function addElement(arr, element) {
  if (!arr.includes(element)) {
    arr.push(element);
    return arr;
  } else {
    return arr;
  }
}
console.log(addElement([3, 2, 1, 4], 100));