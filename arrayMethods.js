// ARRAY METHODS

const numbers = [1,2,3,4,5]
//  .push --> Menambahkan item baru di akhir array
numbers.push(1000)

// .unshift --> Menambahkan item baru di awal array
numbers.unshift(-1)
console.log(numbers);

//  .shift --> Menghapus item index paling awal
const alphabets = ["A","B","C","D"]
alphabets.shift()

// .pop --> Mengahapus item index paling akhir
alphabets.pop()
console.log(alphabets);

// .splice --> Menambahkan, merubah, menghapus item di array
// .splice(startIndex, totalDataToDelete, newData, newData, newData)
const fruits = ['Nanas','Anggur','Jeruk']
fruits.splice(0,2); // dimulai dari index ke-0 dan menghapus 2 data
console.log(fruits);

const cars = ["Toyota","Daihatsu","Honda"]
cars.splice(1,1,"Wuling",'BYD') // Dihitung dari index ke-1 kemudian menghapus 1 data dan mengisi 2 data di index ke-1
console.log(cars);

const vegetables = ["kol","brokoli","wortel"]
vegetables.splice(2,0,"Sawi") 
console.log(vegetables);

// .concat --> Menggabungkan 2 array atau lebih
const nums1 = [1,3,5]
const nums2 = [2,4,6]
const nums3 = [7,8,9]
console.log(nums1.concat(nums2,nums3));

// .slice
const programInPurwadhika = ['JCWD','JCDM','JCBDA','JCAI']
console.log(programInPurwadhika.slice(0,2));

// .includes --> Mengecek suatu data di dalam array
const students = ["Rani","Ica","Vika"]
console.log(students.includes("Ica"));




