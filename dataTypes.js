// PRIMITIVE DATA TYPES
// String, Number, Boolean, Undefied & Null

// STRING = Tipe data yang nilainya diapit dengan ('...'/ "....."/ `....`)
let campusName = `Purwadhika BSD`;
console.log(typeof campusName);

// NUMBER
let score = 100;
let discount = 10.5;
console.log(typeof discount);

// BOOLEAN = Tipe data yang berisikan 2 nilai,  yaitu true/false
const isGraduted = true;
const isPassed = false;

// UNDEFINED & NULL
let myName;
let myNickName = null;
console.log(myName);

// STRING LITERAL
let fullName = "Alfad";
let address = "BSD";
let age = 24;

console.log(
  `Halo, nama saya ` +
    fullName +
    ` saya tinggal di ` +
    address +
    ` dan saya berumur ` +
    age,
);
console.log(`Halo, nama panggilan saya ${fullName} 
            saya tinggal di ${address} dan saya berumur ${age}`);
