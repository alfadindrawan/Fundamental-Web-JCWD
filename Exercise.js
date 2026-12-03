// Nomor 1
// Luas Segitiga
let high = 10;
let width = 5;

let luas = high * width;
console.log(luas);

// Nomor 2
// Keliling segitiga
let keliling = 2 * (high + width);
console.log(keliling);

// Nomor 3
const radius = 5;
const phi = 3.14;
// Diameter, keliling, dan luas lingkaran
const diameterLingkaran = 2 * radius;
const luasLingkaran = phi * radius ** 2;
const kelilingLingkaran = 2 * phi * radius;
console.log(diameterLingkaran);
console.log(luasLingkaran);
console.log(kelilingLingkaran);

// Nomor 4
let y = 80;
let z = 65;
// Mencari panjang sisi segitiga
let sisi= (y**2 + z**2)**0.5;
console.log(sisi);


// Nomor 5
// Konversi hari ke bulan dan tahun
const totalHari = 830;

const sisaTahun = totalHari % 365;
// const tahun = (totalHari - sisaTahun) / 365;

// const hari = sisaTahun % 30;
// const bulan = (sisaTahun - hari) / 30;

// console.log(`${tahun} tahun, ${bulan} bulan, ${hari} hari`);
console.log(sisaTahun);


// Nomor 6
// Selisi tanggal
let date1 = new Date("2026-12-01");
let date2 = new Date("2026-12-20");

let selisi = (date2-date1) / (1000*60*60*24);

console.log(selisi);


