//1º PARTE
let myFruit = "lemon";

switch (myFruit) {
    case "orange":
    case "lemon":
        console.log("Citric");
        break;
    case "banana":
        console.log("Tropical");
        break;
    case "watermelon":
        console.log("Big fruit");
        break;
}

//2º PARTE
let fruit = "lemon";
let avalaibleFruit = new Set(["lemon", "banana", "watermelon"]);

let isAvailable = (avalaibleFruit.has(fruit)) ? "available" : "no available";

console.log(isAvailable);

//3º PARTE
let myFavoriteFruit = "orange";
let myAvailableFruits = {lemon: "Citric", watermelon: "Big Fruit", banana: "Tropical"};


console.log(myFavoriteFruit in myAvailableFruits);