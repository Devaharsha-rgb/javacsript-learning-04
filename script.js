//arrays
let markss = [97, 82, 75, 64, 36];
console.log(markss[0]);
console.log(markss[1]);
console.log(markss[2]);
console.log(markss.length);

let heroes = ["thor", "ironman", "sakthiman", "superman", "spiderman"];
console.log(heroes);

// for (let idx=0;idx<heroes.length;idx++){
//     console.log(heroes[idx])
// }

for (let hero of heroes) {
    console.log(hero.toUpperCase());
}

let marks = [85, 74, 44, 37, 76, 60];
sum = 0;
for (let i = 0; i < marks.length; i++) {
    sum = sum + marks[i];
}
console.log(sum / marks.length);

let items = [250, 645, 300, 900, 50];
let i = 0;
for (let val of items) {
    console.log(`value at index ${i}=${val}`);
    let offer = val / 10
    items[i]=items[i]-offer;
    console.log(`val after offer ${items[i]}`);
    i++;
}
console.log(items)

let foodItems=["potato","apple","litchi","tomato"];
foodItems.push("chips","burger","panner");
foodItems.pop()
console.log(foodItems);

let marvelHeroes =["thor","spiderman","ironman"];
let dcHeroes=["superman","batman"];
let heroess=marvelHeroes.concat(dcHeroes);
console.log(heroess)