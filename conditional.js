// CONDITIONAL STATEMENTS: Pemberian keputusan

// if
const age = 20;
if (age >= 17) {
  console.log("You can create an identity card");
  console.log("=======");
}

if (age >= 18) console.log("You can create identity card");

// if else
const totalPayment = 100000;
const paymentCostumer = 50000;

if (paymentCostumer >= totalPayment) {
  console.log("Payment success");
} else {
  console.log("Payment failed");
}

// nested if
const examScore = 75;

if (examScore >= 90) {
  console.log("Grade: A");
} else if (examScore > 80) {
  console.log("Grade: B");
} else if (examScore >= 70) {
  console.log("Grade: C");
} else if (examScore > 60) {
  console.log("Grade: D");
} else console.log("Tidak ada pilihan");

// Switch case
const grade = "C";

switch (grade) {
  case "A":
    console.log("Excellent");

    break;
  case "B":
    console.log("Good");

    break;
  case "C":
    console.log("Average");

    break;
  default:
    console.log("Lowest");

    break;
}