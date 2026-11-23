// let 2023; // Nos da error porque solo contiene numeros.

// let year2023; // No nos da ningun error pero no podemos ver el contenido.

// let year1 = "2023"; // Declaramos la variable y le damos el valor 2023.
// console.log(year1); // Imprimios el contenido de la variable year1.

// let city1 = "Madrid";
// var town = "Centro";
// console.log(city1, town); // Mostramos los valores que contienen esas variables.

// console.log(city, town);
// let city = "Madrid";
// var town = "Centro";
// // La variable let nos haria hosting ya que esta definida debajo y no consigue su valor.
// // Sin embargo con la variable var no pasa eso si no que nos daria undefined y no nos dariamos cuenta del error. Entonces es recomendado no usar var.

let town = "Centro";
const year = "2023";
console.log(town, year);

town = "Sur";
year = "2022";

console.log(town, year);

// En este caso nos dejaria ejecutar todo hasta que a la variable const le cambiamos el valor 
// ya que esa variable no permite hacer como con let que nos deja cambiar el valor más abajo.