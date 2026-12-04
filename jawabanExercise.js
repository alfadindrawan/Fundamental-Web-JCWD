// JAWABAN EXERCISE LOOPING
// Mencari ganjil genap

console.log(">>SOAL KE-1<<");

function CheckOddOrEven(number) {
  if (number % 2 === 0) {
    console.log(`${number} is even`);
  } else {
    console.log(`${number} is odd`);
  }
}

CheckOddOrEven(100);
CheckOddOrEven(3);
CheckOddOrEven(103);

console.log(">>SOAL KE-2<<");

// Mencari bilangan prima

function CheckPrimeOrNot(number){
    let isPrime = true; 

    if(number <= 0) return;

    for(let i=2; i<number; i++){
        if(number % i === 0){
            isPrime = false; 
            break; 
        }
    }

    if(isPrime === false){
        console.log(`${number} is not prime`)
    }else{
        console.log(`${number} is prime`)
    }
}; 

CheckPrimeOrNot(10); 
CheckPrimeOrNot(7); 
CheckPrimeOrNot(1); 
CheckPrimeOrNot(-1); 

console.log(">>SOAL KE-3<<");

// Mencari penjumlahan sampai ke-n

function SumToN(number){
    let total = 0; // loop1 = 1; loop2 = 3; ... 

    for(let i=1; i <= number; i++){
        total += i; 
    }

    return total;
}

console.log(SumToN(10))
console.log(SumToN(5))

console.log(">>SOAL KE-4<<");

// Mencari factorial

function Factorial(number){
    let total = 1;

    for(let i=1; i <= number; i++){
        total *= i; 
    }

    return total;
};

console.log(Factorial(5));

console.log(">>SOAL KE-5<<");
// Mencari bilangan Fibonacci

function FibonacciNumbers(number){
    let firstNum = 1; 
    let secondNum = 1; 

    for(let i=3; i <= number; i++){
        let now = firstNum + secondNum; 
        firstNum = secondNum; 
        secondNum = now; 
    }

    return secondNum;  
}

console.log(FibonacciNumbers(15));
