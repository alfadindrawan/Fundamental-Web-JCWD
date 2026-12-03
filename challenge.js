// Membuat Total Belanja

const totalPrice = 210000;
const isMember = true;
const minPursche = 200000;
let discount = 0;
let deduction = 0;
let totalPayment = 0;

if (totalPrice >= minPursche && isMember === true) {
  discount = 0.05;
  deduction = totalPrice * discount;
  totalPayment = totalPrice - deduction;
} else if (totalPrice >= minBelanja && isMember === false) {
  discount = 0.03;
  deduction = totalPrice * discount;
  totalPayment = totalPrice - deduction;
} else {
  discount = 0;
  deduction = totalPrice * discount;
  totalPayment = totalPrice - deduction;
}

console.log(`
    Total Belanja: ${totalPrice}
    Diskon: ${discount}
    Potongan: ${deduction}
    Total Bayar: ${totalPayment}
    `);

/*
if (totalPrice >= minBelanja && isMember === true) {
    let totalBayar = (totalPrice * 0.05) + totalPrice;
    console.log(`Total Belanja: ${totalPrice}`);
    console.log(`Diskon: 5%`);
    console.log(`Potongan: ${totalPrice * 0.05}`);
    console.log(`Total bayar: ${totalBayar}`);
} else if (totalPrice >= minBelanja && isMember === false) {
    let totalBayar = (totalPrice * 0.03) + totalPrice;
    console.log(`Total Belanja: ${totalPrice}`);
    console.log(`Diskon: 3%`);
    console.log(`Potongan: ${totalPrice * 0.03}`);
    console.log(`Total bayar: ${totalBayar}`);
} else if(totalPrice < minBelanja && isMember === true && isMember === false){
    let totalBayar = totalPrice;
    console.log(`Total Belanja: ${totalPrice}`);
    console.log(`Diskon: 3%`);
    console.log(`Potongan: ${totalPrice * 0.03}`);
    console.log(`Total bayar: ${totalBayar}`);
}
    */
