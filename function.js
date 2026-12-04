// FUNCTION --> Wadah menampung kode

// Function Declaration
function greeting() {
  console.log("Hello, world!!");
}
greeting();

// Function Expression
const welcome = function () {
  console.log("Hello juga!!");
};
welcome();

// Function Arrow
const hello = () => {
  console.log("Hy semua!!");
};
hello();

// Function with params --> Dengan paramater
function greet(name, asal) {
  console.log(`Hello nama saya ${name} asal saya dari ${asal}`);
}
greet("Alfad", "Makassar");
greet("Ica","Jakarta")

const greetis = (hobi, makanan) => {
  console.log(`Hobi saya adalah ${hobi}, dan saya suka makan ${makanan}`);
};
greetis("main game", "ayam");

// Function Scope --> Function with return 
function printOut() {
    const fullName = "Alfad"
    const address = "BSD"

    return fullName
}

const newData = printOut()
console.log(newData);

// Destructuring Array --> Bila memanggil 2 nilai
function print() {
    const name = "Indra"
    const address = "Pagedangan"

    return [name, address]
}

const newName = print()
console.log(newName[0]);
// console.log(newName[1]);

const [x,y] = print()
console.log(x);
console.log(y);


