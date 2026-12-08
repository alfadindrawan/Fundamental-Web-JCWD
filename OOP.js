// OBJECK ORIENTED PROGRAMING

// OBJECK
const user = {
  username: "Alfad",
  email: "alfad@gmail.com",
  password: "123abcd",
  "full-address": "......",
};
console.log(user.username);
console.log(user.email);
console.log(user["password"]);
console.log(user["full-address"]);

const profile = new Object();
profile.user = "Alfad Indrawan";
profile.address = "Makassar";
profile.hobby = "Playing Game";

console.log(user);
console.log(profile);

const student = {
  greeting() {
    console.log("Hello World!!");
  },
};
student.greeting();

// MUTABLE DAN IMMUTABLE

// IMMUTABLE --> Tidak dapat merubah data index hanya bisa di re-create
let fullname = "Alfad Indrawan";
fullname[0] = "i";
fullname = "Ilfad Indrawan";
console.log(fullname);

// MUTABLE
const fruit = ["Apel"];
fruit.push("Melon");
fruit[0] = "Watermelon";
console.log(fruit);

const vegetables = ["Brokoli", "Sawi", "Kangkung"];
const newVegetables = vegetables;
vegetables[0] = "Buncis";
newVegetables.push("Bayam");
console.log(vegetables);
console.log(newVegetables);

// Spread Operator (untuk menghindari reference data/type)
{
  const vegetables = ["Grape", "Orange"];
  const newVegetables = [...vegetables]; // ...Disebut dengan spread operator
  newVegetables.push("Durian");

  console.log(vegetables);
  console.log(newVegetables);

  const user = {
    username: "alfad",
  };
  const newUser = { ...user };
  newUser.password = "123abcd";
  console.log(user);
  console.log(newUser);
}

{
  console.log("OPERATOR ?");

  const userName = {
    name: "ica",
    address: "Mks",
  };

  console.log(userName?.age?.umur); // ? Untuk objeck yang tidak ada/undefined
}

// DESTRUCTURING ASSIGMENT
const foods = ["Ayam Bakar", "Nasi Uduk", "Nasi Padang"];
const [food1, food2, food3] = foods;
console.log(food1);
console.log(food2);

{
  const studentPWD = {
    fullname: "Varel",
    address: "BSD",
    age: "25",
  };

  const { age, address, fullname } = studentPWD;
  console.log(address);
}
