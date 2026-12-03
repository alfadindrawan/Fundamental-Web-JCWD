let phoneNumber = 62534399278023;
let phoneNumber2 = 625343992732112;

// Cara 1
let stringPhoneNumber = phoneNumber.toString().slice(0, -3) + "***";
console.log(stringPhoneNumber);
console.log(typeof stringPhoneNumber);

// Cara 2
// Step 1
let stringPhoneNumber2 = phoneNumber2.toString();
// Step 2
let showPhoneNumber = stringPhoneNumber2.slice(
  0,
  stringPhoneNumber2.length - 3,
);
// Step 3
console.log(`${showPhoneNumber}***`);
