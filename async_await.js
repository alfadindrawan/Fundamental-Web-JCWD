// ASYNCROUNUS AWAIT

console.log(">>TASK PERTAMA<<");

async function GetPosts() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!res.ok) {
      throw new Error("Respon jaringan bermasalah");
    }
    const result = await res.json(); // Merubah format string ke object
    console.log(result);
    
  } catch (error) {
    console.log(error);
  }
}
GetPosts();


console.log("TASK KEDUA");

const carts = ['kaos','sepatu','celana']

function DeleteItem(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            if(carts.length === 0) return reject('Cannot delete data. Carts already empty')

                carts.pop()
                return resolve('Delete item success')
        }, 2000)
    })
}

function GetItem(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            if(carts.length > 0){
                return resolve(carts)
            }

            return reject('Carts already empty!')
        }, 1000)
    })
}

async function Main() {
    try {
        const res = await DeleteItem()
        console.log(res);
        
        const res2 = await DeleteItem()
        console.log(res2);
        
        console.log(">>GET<<");
        
        const get = await GetItem()
        console.log(get);
        
    } catch (err) {
        
    }
}
Main()
