// PROMISE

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

DeleteItem()                    // --> pemanggilan untuk DeleteItem
.then((res)=>{
    console.log('.then');
    console.log(res);
    
    return GetItem()            // --> pemanggilan untuk GetItem
})
.then((res)=>{              
    console.log('.then');
    console.log(res);
})
.catch((err)=>{
    console.log('.catch');
    console.log(err);
})