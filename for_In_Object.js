// FOR IN LOOP --> Looping untuk objeck

const user = {
    user: 'Alfad Indrawan',
    password: '123abc'
}

for(let key in user){
    console.log(key); // Looping key
    console.log(user[key]); // Looping Value
}

