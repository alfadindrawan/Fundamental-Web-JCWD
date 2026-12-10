//01. Function untuk mengonversi judul kolom lembar Excel menjadi nomor kolom yang bersesuaian

function konversi(kolom) {
  let ubahData = kolom.trim().toUpperCase();

  if (ubahData.length === 0 || !/^[A-Z]+$/.test(ubahData)) {
    throw new Error(`Judul kolom tidak valid: "${kolom}"`);
  }

  let hasil = 0;

    // ubahData.forEach((char) => {
    //   const nilaiHuruf = char.charCodeAt(0) - 64
    //   hasil = hasil * 26 + nilaiHuruf
    // });

  for (let char of ubahData) {
    const nilaiHuruf = char.charCodeAt(0) - 64;
    hasil = hasil * 26 + nilaiHuruf;
  }

  return hasil;
}
console.log(konversi('A'));

// 02. 

function findDuplicate2(arrNumbers) {
  let resultDuplicate = [];

  arrNumbers.forEach((item) => {
    if (
      arrNumbers.indexOf(item) === arrNumbers.lastIndexOf(item) &&
      resultDuplicate.includes(item) === false
    ) {
      resultDuplicate.push(item);
    }
  });
  return resultDuplicate;
}
console.log(findDuplicate2([2]));

// 03 
