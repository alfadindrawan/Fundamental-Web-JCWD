// VARIABEL : UNTUK MENYIMPAN DATA

// SYNTAX Var
var programName = "JCWD";
console.log(programName);

// RULE PEMBUATAN VARIABLE
// 1. Nama Variable tidak boleh ambigu
var streetName = "Bung Karno";

// 2. Nama variable bisa ditulis dengan camelCase, PacalCase, snake_case
var studentScoreModule01 = 100;
var StudentScoreModule01 = 90;
var student_score_module01 = 70;

console.log(studentScoreModule01);
console.log(StudentScoreModule01);
console.log(student_score_module01);

// 3. Nama Varibel tidak boleh diawali dengan angka atau spesial karakter (kecuali _ dan $)
// var #student
// var @student
var $student;
var _student;

// Tipe Variabel
// var, let, const

//                                               var             let             const
// nama variabel boleh duplikat                  YES             NO              NO

var student_score = 70;
var student_score = 100;

// let student_score01 = 50;
// let student_score01 = 80;
// console.log(student_score01);

// const student_score02 = 50;
// const student_score02 = 80;
// console.log(student_score02);

// variabel bisa diubah                         YES             YES               NO
let examModule = 100;
examModule = 200;
console.log(examModule);

// const examModule02 = 100;
// examModule02 = 300;
// console.log(examModule02);

// Punya aturan scope?                          NO              YES              YES

var programNameJC = "WD41";

{
  var programNameJC = "WD42";
}
console.log(programNameJC);

// let

let programNameJC01 = "WD41";

{
  let programNameJC01 = "WD42";
  console.log(programNameJC01);
}

