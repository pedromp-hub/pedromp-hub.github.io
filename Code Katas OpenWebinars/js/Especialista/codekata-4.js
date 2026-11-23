//1º PARTE
let enumeration = [];

for (let i = 0; i < 10; i++) {
    enumeration[i] = i + 1;
}

console.log(enumeration);

//2º PARTE
let limit = 3;

do {
    console.log(limit--);
} while(limit > 3);

console.log("He acabado el bucle");

//3º PARTE
let fruits = ["orange", "lemon", "grape"];
let myOptions = new Set("watermelon", "orange", "banana");

for (let elem of fruits) {
    if (myOptions.has(elem)) {
        console.log(elem);
        break;
    } else {
        console.log(elem);
        continue;
    }
}