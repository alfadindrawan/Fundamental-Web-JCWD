// Logical Operator

/* 
    AND (&&)
        - Harus kondisinya bernilai true

    OR (||)
        - Bila salah satu bernilai true maka hasilnya true 

    NOT (!)
        - Negasi/kebalikan
*/

// AND (&&)
console.log(10 === 10 && 1 === "1"); // false
console.log(String(123) == "123" && 10 === "10" && Number("1") === "1"); // true AND false AND false -> false

// OR (||)
console.log("abc" === "ABC" || 1 === 1); // true
console.log(parseInt("123ABC") === Number("123ABC") || 100 !== "100"); // false OR true -> true

const randomStr = parseInt("123ABC");
const randomStr2 = parseInt("z123ABC");
const randomNmbr = Number("123ABC");
console.log(randomStr2);
console.log(randomNmbr);

console.log("abc" === "ABC" || (1 === 1 && 10 === "10")); // false 

// NOT (!) kebalikan
console.log(!(1 === 1 && 2 == 2)); // true-> false