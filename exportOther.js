// EXPORT NAMED
/*
    1. dibungkus kurung kurawal saat pemanggilan
    2. tidak dapat dibuatkan nama alias
    3. dapat digunakan berkali2 
*/

export function Greeting() {
    console.log("Greeting");
}

export const URL = 'google.com'

// EXPORT DEFAULT
/* 
    1. hanya dapat digunakan sekali
    2. bisa dibuatkan nama alias
*/

export default function Profile() {
    console.log("Alfad");
}