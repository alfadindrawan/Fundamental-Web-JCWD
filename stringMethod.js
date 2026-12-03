// METHOD: Code siap pakai untuk manipulasi data

// STRING METHOD
// Slice --> .slice(startIndex, endIndex)
const description = 'Lorem ipsum dolor'
console.log(description.slice(0,5));  //slice index ke-0 sampai ke-5
console.log(description.slice(3,6)); //slice index ke-3 sampai ke-6
console.log(description.slice(8,5)); //output kosong
console.log(description.slice(0,1000)); //menampilkan keselurahan

// Substring --> .substring(startIndex, endIndex)
const title = 'belajar pemrograman';
console.log(title.substring(0,5)); //slice index ke-0 sampai ke-4
console.log(title.substring(5,0)); //direverse 
console.log(title.substring(1000,0));


// Replace --> .replace(findText, newText) = Menimpa text yang baru
desc = 'Saya Belajar Javascript'
console.log(desc.replace('Belajar', 'manggunakan'));
console.log(desc.replace('Java','Python'));

// toUppercase & tolowerCase --> .toUpperCase() & .toLowerCase()
const kalimat = 'berMAIN'
console.log(kalimat.toLowerCase());

// indexOf & lastIndexOf --> .indexOf() & .lastIndexOf() = Mencari huruf pada index keberapa
const JC = 'Purwadhika Digital School';
console.log(JC.indexOf('w'));
console.log(JC.lastIndexOf('l'));

// search --> .search(findText) = Mencari karakter dengan output boolean
console.log(JC.search('g'));






