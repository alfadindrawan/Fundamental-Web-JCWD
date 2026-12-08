// LOOPING OBJECT ARRAY

const Products = [
    {name: 'indomie', price: 3500},
    {name: 'Pepsodent', price: 8500}
]

Products.push({name: 'Cheetos', price: 12000})

Products[0]
Products[0].name
console.log(Products[0]['price'])

console.log("FOR");

for(let i=0; i < Products.length; i++){
    console.log(Products[i].name);
    console.log(Products[i].price);
}

console.log("FOR OF");

for(let Product of Products){
    console.log(Product.name);
    console.log(Product.price);
}

console.log("FOREACH");

Products.forEach(product => {
    console.log(product.name);
    console.log(product.price);
})

