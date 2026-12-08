// CLASS --> Template untuk membuat object

class User {
  username = "";
  email = "";
  address = "";

  constructor(username, email, noHP) {
    this.username = username;
    this.email = email;
  }

  addAddress(newAddress) {
    this.address = newAddress;
  }

  greeting() {
    console.log(`Hello ${this.username}`);
  }
}

const user1 = new User('Alfad', 'alfad@gmail.com')
const user2 = new User('Ica','ica@gmail.com')
user1.addAddress('Bekasi')
console.log(user1);
user1.greeting()



// ENCAPSULATION --> Membungkus object dalam class agar menjadi private dan tidak dapat diakses di luar kelas
class bankAccount{
    fullname = ''
    #balance = 0 // tanda # untuk private

    constructor(fullname, initBalance){
        this.fullname = fullname
        this.#balance = initBalance
    }

    set updateBalance(newBalance){
        if(newBalance <= 0) return
        this.#balance += newBalance
    }

    get readBalance(){
        return this.#balance
    }
}

const user01 = new bankAccount('Alfad',1000000)
// user01.balance = -999 // Membuat data baru
user01.updateBalance = 500000
console.log(user01.readBalance);
