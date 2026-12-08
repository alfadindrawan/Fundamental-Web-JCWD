// 11. Based on the array below write a function that will return primitive data types only
console.log("EXERCISE 3");
console.log("Soal 11");

function primitiveData(arr) {
  let result = [];

  arr.forEach((item) => {
    if (typeof item !== `object` && typeof item !== `function`) {
      result.push(item);
    }
  });
  return result;
}

console.log(primitiveData([1, [], undefined, {}, "string", {}, []]));
