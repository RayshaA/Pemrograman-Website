// function

// deklarasi function
function sayHello() { // name function sayHello 
    console.log("Hello World"); // blok program
}

sayHello(); // pemanggilan function sayHello

// function expression
const hello = function() { // name function hello
    console.log("hello"); 
}

hello(); // pemanggilan function hello

// arrow function
const world = () => {
    console.log("world");
}

world(); // pemanggilan function world

// function dengan parameter
function mahasiswa(nama) {
    console.log(`Nama mahasiswa: ${nama}`);
}

mahasiswa("Irfan"); // pemanggilan function mahasiswa dengan parameter nama

// function dengan return value
function jumlah(a, b) {
    return a + b;
}

console.log(nilai = jumlah(5, 10)); // pemanggilan function jumlah dengan parameter a dan b

// function dengan default parameter
function nilai2(x, y = 15) {
    return x + y;
}

const hasil = nilai2(5);
console.log(hasil);

// function dengan rest parameter
function sum(...nilai) {
    return nilai.reduce((total, num) => total + num, 0);
}

const total = sum(1, 2, 3, 4, 5);
console.log(total);

// function dengan callback
// function inputData(callback) {
//     const nama = prompt("Masukkan nama mahasiswa: ");
//     callback(nama);
// }

// inputData(function(nama) {
//     console.log(nama);
// });

// function dengan closure
function outerFunction(outerVariable) {
    return function innerFunction(innerVariable) {
        console.log(outerVariable, innerVariable);
    }
}

outerFunction("outside")("inside"); // pemanggilan function outerFunction dengan parameter outerVariable dan innerFunction dengan parameter innerVariable
//innerFunction("inside"); // pemanggilan function innerFunction dengan parameter innerVariable

// function dengan IIFE (Immediately Invoked Function Expression)
(function() {
    console.log("menjalankan fungsi immediately");
})();

// fungsi rekursif
function factorial(n) {

    // base kondisi
    if (n === 1) {
        return 1;
    }

    return n * factorial(n - 1);
}

console.log(factorial(5)); // pemanggilan fungsi itu sendiri

// function async/await

async function fetchData(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();
        return data;
    }catch (error) {
        console.error("Error fetching data:", error);
    }
}

fetchData("https://jsonplaceholder.typicode.com/todos/1")
    .then(data => console.log(data))
    .catch(error => console.error(error));

// function generator
function* generatorFunction() {
    yield 1;
    yield 2;
    yield 3;
}

const generator = generatorFunction();
console.log(generator.next().value); // 1
console.log(generator.next().value); // 2
console.log(generator.next().value); // 3