// FETCH

// Fetch a file
// fetch(`https://jsonplaceholder.typicode.com/posts`)
//   .then(function(response) {
//      return response.text();
//   })
//   .then(function(data) {
//     myDisplayer(data);
//   });

//   async function loadText(file) {
//   const response = await fetch(file);
//   myDisplayer(response.url);
// }

console.log('FETCH PERTAMA');

fetch('https://jsonplaceholder.typicode.com/posts/id: 1')
  .then((res) => {
    if (!res.ok) {
      throw new Error("Respon jaringan bermasalah");
    }
    return response.json(); // Merubah format string ke object
  })
  .then((res) => {
    // console.log("Judul tugas:", todo.title);
    console.log(res);
  })
  .catch((err) => {
    console.error("Error:", err);
  });

console.log('FETCH KEDUA');

  async function ambilTodo(id) {
  const url = `https://jsonplaceholder.typicode.com/posts/${id}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const todo = await response.json();

    console.log("ID Tugas :", todo.id);
    console.log("Judul    :", todo.title);
    console.log("Selesai  :", todo.completed ? "Ya" : "Belum");
  } catch (error) {
    console.error("Gagal mengambil data:", error.message);
  }
}

// Memanggil fungsi untuk mengambil todo
ambilTodo(2);