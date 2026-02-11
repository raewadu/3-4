let arrayNumbers=[1,2,5,4,7,2]
arrayNumbers.push(1)
console.log(arrayNumbers);
arrayNumbers.shift()
console.log(arrayNumbers);
console.log(arrayNumbers.filter((num) => num % 2 === 0))
console.log(arrayNumbers.map((el)=>{
    return el*5
})
)
console.log(
    arrayNumbers.reduce((prev, el)=>{
        return prev+el
    }, 0)/ arrayNumbers.length
)
console.log(
    arrayNumbers.sort((a, b)=> {
        return a-b
    })
)
const fames = [
    {name: "Leonardo DiCaprio", age: 51, role: "Actor"},
    {name: "Beyoncé", age: 44, role: "Singer"},
    {name: "Tom Cruise", age: 63, role: "Actor"},
    {name: "Scarlett Johansson", age: 21, role: "Actor"},
    {name: "Cristiano Ronaldo", age: 41, role: "Footballer"},
    {name: "Ariana Grande", age: 18, role: "Singer"},
    {name: "Dwayne Johnson", age: 13, role: "Actor"},
    {name: "Taylor Swift", age: 36, role: "Singer"},
    {name: "Keanu Reeves", age: 61, role: "Actor"},
    {name: "Rihanna", age: 19, role: "Singer"}
];
console.log(
    fames.map((el)=>{
        return el.name
    })
)
console.log(
    fames.map((el)=>{
        return el.name + " is a " + el.role
    })
)
let maxAge = 0;
let minAge=fames[0].age;
fames.forEach((el) => {
    if (el.age > maxAge) {
        maxAge = el.age;
    }
    if(el.age<minAge){
        minAge=el.age
    }
});
console.log(maxAge-minAge);
console.log(
    fames.some((el)=>{
        return el.age<19
        })
)
console.log(
    fames.filter((el)=>{
        return el.age>20        })
)