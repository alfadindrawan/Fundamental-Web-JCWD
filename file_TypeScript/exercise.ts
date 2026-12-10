// Nomor 1 Menggabungkan dua array




// function Merge(arr1: string, arr2: string): string{
//     const gabung = arr1.concat(arr2)
//     return gabung
// }
// Merge()

console.log(">>NOMOR 1<<");

interface TipeData{
    name: string
    email: string
}

const arr1: TipeData[] = [
    { name: "Student 1", email : 'student1@mail.com' },
    { name: "Student 2", email : "student2@mail.com" }
]

const arr2: TipeData[] = [
    { name: "Student 1", email : "student1@mail.com" },
    { name: "Student 3", email : "student3@mail.com" }
]

/*

function gabungDanTimpa(data1: TipeData[], data2: TipeData[]): TipeData[] {
  const hasil: TipeData[] = [];

  // 1. Masukkan data dari arr1, timpa bila email-nya ada di arr2
  for (const item1 of data1) {
    const pengganti = data2.find(
      (item2) => item2.email.toLowerCase() === item1.email.toLowerCase()
    );
    hasil.push(pengganti ? { ...pengganti } : { ...item1 });
  }

  // 2. Tambahkan item baru dari arr2 yang belum ada di hasil
  for (const item2 of data2) {
    const sudahAda = hasil.some(
      (item) => item.email.toLowerCase() === item2.email.toLowerCase()
    );
    if (!sudahAda) {
      hasil.push({ ...item2 });
    }
  }

  return hasil;
}

console.log(gabungDanTimpa(arr1, arr2));
*/

function gabungDanTimpa(data1: TipeData[], data2: TipeData[]): TipeData[] {
  const peta = new Map<string, TipeData>();

  // Gabungkan semua data; jika email sama, data2 otomatis menimpa data1
  for (const item of [...data1, ...data2]) {
    peta.set(item.email, item);
  }

  return Array.from(peta.values());
}

console.log(gabungDanTimpa(arr1, arr2));

console.log(">>NOMOR 3<<");

function Factorial(number: number): number{
    let total: number = 1;

    for(let i: number=1; i <= number; i++){
        total *= i; 
        console.log(total);
    }

    return total;
};


console.log(Factorial(5));