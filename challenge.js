/*
    supermarket yang menyediakan food&beverage, fashion, 
    dan electronic

    01. sebutkan properti apa saja yang terdapat di tiap kategori
    02. Buatkan class untuk tiap kategori

*/


class Product{
   constructor(name,price, discount, category) {
    this.name = name
    this.price = price
    this.discount = discount
    this.category = category
   }
}

class FoodAndBeverage extends Product {

    constructor(name, price, discount,expiredDate,weight,calories,flavour,category) {
        super(name,price,discount,category)
        this.expiredDate = expiredDate
        this.weight = weight
        this.calories = calories
        this.flavour = flavour
    }

}
const product1 = new FoodAndBeverage('cheetos',13500,'5%','20/12/2026')
console.log(product1);

console.log('FASHION');

class Fashion {
    constructor(name, price, discount,size,color,material,brand) {
        super(name,price,discount,category)
        this.size = size
        this.color = color
        this.brand = brand
        this.material = material
    }


}
const fashion1 = new Fashion('Jeans',800000,'10%','M','Blue')
console.log(fashion1);

console.log('ELECTRONIC');

class Electronic extends Product {

    constructor(name, price, discount,category,material) {
        super(name,price,discount,category)
        this.brand = brand
    }


}
const electronic1 = new Electronic('Laptop',25000000,'10%','Laptop','Lenovo')
console.log(fashion1);

