const findSingleNum = (nums: number[]): number => {
    let result:number = 0
  for (const num of nums) {
    let dupe: number = 0;
    for (const copyNum of nums) {
      if (num === copyNum) {
        dupe++;
      }
    }
    if (dupe <= 1) {
      result = num;
      break;
    }
  }
  return result
};
console.log("Find Single Number");

console.log(findSingleNum([2,4,6,6,4]));
