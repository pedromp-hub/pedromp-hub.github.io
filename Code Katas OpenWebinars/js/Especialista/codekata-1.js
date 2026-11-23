//PARTE 1
let namedCollection = ["Pedro", "Christian", "Pablo", "Gonzalo"];

console.log(namedCollection);

console.log(namedCollection[0]);

//PARTE 2
let enumu = new Set([1, 7, true, "Hola"]);

console.log(enumu.has(76));

enumu.add("Adios");

console.log(enumu);

//PARTE 3
let mapeo = new Map([
    ["1", "Pedro"],
    [2, "Alumno"]
]);

mapeo.set(1, "OpenWebinars");

console.log(mapeo.get("1"));

//PARTE 4
let objeto = {
    name: "Pedro",
    surname: "Montero"
};

console.log(objeto);

//PARTE 5
let currentDate = new Date();

console.log(currentDate);

let secondCurrentDate = new Date();

console.log(secondCurrentDate);



