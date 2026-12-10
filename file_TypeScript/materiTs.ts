// TYPESCRIPT
let fullName: string = "Alfad"
let isGraduated: boolean = true
const score: number = 100
let str: string | number = ''
str = 100

console.log(str);

// Function 
function Greeting(user: string, age: number): void{
    console.log(user, age);
    
}
Greeting('alfad', 25)

function Hello(): number[]{
    return [10,20,30]
}

console.log(Hello())

// INTERFACE & TYPE

// INTERFACE
interface User {
    name: string
    age: number
    isMain: boolean
    username?: string
}

const user: User = {
    name: 'alfad',
    age: 0,
    isMain: false,
}

user.username = ''
console.log(user.name)

// TYPE
type Student = { 
    fullname: string
    isGraduated: boolean
}


const student: Student = {
    fullname: '',
    isGraduated: false
}

// LOOPING
const fruits = ['apel', 'mango']
fruits.forEach((item: string, idx: number) => {
    console.log(item);
    
});

for (let i: number = 0; i < 10; i++) {
    console.log(i);
    
    
}