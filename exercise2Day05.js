// 06. function from a given array of mixed data types and return the sum of all the number
console.log("EXERCISE 2");
console.log("Soal 6");

function sumNumber(arr) {
  let hasil = 0;

  arr.forEach((item) => {
    if (typeof item === "number") {
      hasil += item;
    }
  });

  return hasil;
}
console.log(sumNumber(["3", 1, "string", null, false, undefined, 5]));

// 07. Function to insert multiple given integer (not an array) to an array and have a maximum size input
console.log("\n");
console.log("Soal 7");

function multipleInsert(arr, max) {
  return arr.slice(0, max);
}
console.log(multipleInsert([5, 10, 24, 3, 6, 7, 8], 5));

// 08. Function that will combine 2 given array into one array
console.log("\n");
console.log("Soal 8");

function combine(arr1, arr2) {
  return arr1.concat(arr2);
}

console.log(combine([1, 2, 3], [5, 6, 7]));

// 09. Function to find duplicate values in an array
console.log("\n");
console.log("Soal 9");

function findDuplicate(arr) {
  let dataDuplicate = [];
  let dataAwal = [];

  arr.forEach((item) => {
    if (dataAwal.includes(item)) {
      if (!dataDuplicate.includes(item)) {
        dataDuplicate.push(item);
      }
    } else {
      dataAwal.push(item);
    }
  });

  return dataDuplicate;
}

console.log(findDuplicate([2, 4, 5, 5, 7, 8, 8, 2]));

console.log("Cara 2");

function findDuplicate2(arrNumbers) {
  let resultDuplicate = [];

  arrNumbers.forEach((item) => {
    if (
      arrNumbers.indexOf(item) !== arrNumbers.lastIndexOf(item) &&
      resultDuplicate.includes(item) === false
    ) {
      resultDuplicate.push(item);
    }
  });
  return resultDuplicate;
}
console.log(findDuplicate2([2, 4, 5, 5, 7, 8, 8, 2]));

// 10. Function to find the difference in 2 given array
console.log("\n");
console.log("Soal 10");

function differenceNum(arr1, arr2) {
  let dataDuplicate = [];
  //   for (i = 0; i < arr1.length; i++) {
  //     if (dataDuplicate.includes(arr1) === dataDuplicate.includes(arr2)) {
  //       resultDifferent.push(i);
  //     }

  arr1.forEach(item => {
    if(!arr2.includes(item) && !dataDuplicate.includes(item)){
        dataDuplicate.push(item)
    }
  });

  arr2.forEach(item => {
    if(!arr1.includes(item) && !dataDuplicate.includes(item)){
        dataDuplicate.push(item)
    }
  });
  return dataDuplicate;
  //   console.log(arr1);
}
console.log(differenceNum([5, 4, 2, 8, 3], [2, 4, 3, 8, 6]));

console.log("CARA 2");

function findNum(arr1,arr2){
    let beda1 = arr1.filter(item => !arr2.includes(item))
    let beda2 = arr2.filter(item => !arr1.includes(item))

    return beda1.concat(beda2)
}
console.log(findNum([2,3,4,1],[2,3,5,6]));


