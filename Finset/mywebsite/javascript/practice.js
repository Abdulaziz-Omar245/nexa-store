// FUNCTIONS
// they are a reusable block of
// code designed to perform a task
// FUNCTION DECLARATION
function showMessage() {
    console.log("Hello")
}
showMessage()

// LOCl vAEIABLES
// are varaibles declared inside a function
// which can only be accessed inside the function

function showMessage() {
    let message = "Hello"
    console.log(message)
}
// console.log(message) local variables can only be accesed in the function
showMessage()

// outer variable
// functions can acces a variable declared outside of it

let name = "Abdul"
function userName() {
    console.log(name)
}
userName()

// VARIABLE SHADOWING
// its when a local varaiable with the same name as the outer
// 
// let userName = "Omar"
function firstName() {
    let userName = "Abdul"
    console.log(userName)
}
firstName()

// PARAMETERS AND ARGUMENTS
// parameters allow us to pass information into functions
// arments are the information passed into functions
function myNames(from, text) {
    console.log(from,": " + text )
}
// myNames("Omar", "Hello") omar and text are arguments



// DEFAULT VALUES
// we assigned default values to parametes when 
// arugments havent been provided
function firstNames(from, text="No text given") {
    console.log(from,": " + text)
}
firstNames("Omar")

// RETURNED VALUE
// a function can return a result back 
// to the code that called it
function sum(a,b) {
    return a + b
}
let result = sum(5,10)
console.log(result)


// loops & iterations
// A loop allows us to execute a blocke os code 
// repeatedly  while a particular condition is true

// THE FOR...LOOP
// this loop is important when we know h0ow many times we need
// to repeat something or have a clear count
// syntax

// for (initialization; condition; incerement) {

// }

for (let i=0;  i <=5; i++) {
    console.log(i)
}

// WHILE....LOOP
// unlike the for loop...initialization and increment
// are handled differently
let i = 1
while(i <=5) {
    console.log(i)
i++;
}
// THE FOR OF LOOP

// Allows us to itearate over iterable objects
// syntax
// for(let value of iterable)
// so instead of using indexes for example in arrays you
// can iterate over the array elements using for of looop
 const fruits = ["Apple", "Oranges","Mango" ];

 for (const fruit of fruits) {
    console.log(fruit)
 }

//  NESTED LOOPS
// its simply a loop inside a loop

for (let i = 1; i<=5; i++) {
    for (let j = 1; j<=2; j++) {
        console.log(i , j)
    }
}

// THE FOR IN LOOP
// it itearates over property keys of an object
const student = {
    name: "Ali",
    age: 20,
    course: "Javascript"
}
for(const key in student) {
    console.log(key) 
    console.log(student[key])   
}

// CONTINUE SKIPS OVER AN ITERATION
for (let i=0; i<=5; i++) {
    if (i ===3) {
        continue
    }
    console.log(i)
}

// BREAK TERMINATES THE LOOP
for (let i=0; i<=5; i++) {
    if (i ===3) {
        break
    }
    console.log(i)
}

// OBJECTS are data structure used to store related information in key-value
// synatx
// cont student = {
// name:"Abdul"
// age: 21
// } (name and age are property names/keys) (Abdul and 21 are values)

// CREATING OBJECTS 
// declare a variable then use {} to create empty object

// ACCESSING THE OBJECT PROPERTIES
const user = {
    name: "Abdul",
    age:21,
    course: "Javascript"


};
console.log(user.name)
console.log(user.age)

// USING SQUARE BRACKET  NOTATION
console.log(user["course"])

// Square bracket notation is also used to accesss multiword property names
// mainly because they contain spaces
// Multiword names is usually encoded in quotes
let man = {
    name: "Ashisho",
    "favorite color": "Blue" 
}
console.log(man.name)
console.log(man["favorite color"])

// ADDING PROPERTY
const person = {
    name:"Bushy",
    course: "Javascript"
}
person.age = 20
console.log(person)

// Changing a property
person.name = "Halima"
console.log(person)

// Deleting a property
delete person.course
console.log(person)

// USING THE IN OPERATOR
const human = {
    lastName: "Abuu",
    age: 25
}

console.log("age" in human)
console.log("name" in human)

// THE FOR IN LOOP
// it allows uys to iterate over object property keys

const tutors = {
    name:"Wembe",
    age: 33,
    course: "Javascript"
}
for(let key in tutors) {
    console.log(key, tutors[key])
}

// FETCH
// its an api that allows us to send https request to severs
// and retrieve or send data

// HTTPS REQUEST METHODS
// GET RETRIEVES DATA
// POST SEND DATA
// PUT UPDATES DATA
// DELETE DELETE DATA

// MAKING A GET REQUEST it doesnt use method
// get is the default method Fetch uses to retrieve daata
// const response = await fetch("https://example.com/products")

// MAKING A POST REQUEST
// const response = await fetch("https://example.com/users", {
// method: "POST"
// })

// SETTING A REQUEST BODY
// CONST USER = {
// name: "Tutu"
// age: 21
// }

// const response = await fetch("https://example.com/users",{
// method: "POST"
// body:JSON.stringify(user) converts JS object into JSON string
// })

// SETTING HEADERS
// const response = await fetch("https://example.com/users", {
//     method: "POST", tells the server what opearation we're perfoming

//     headers: {
//         "Content-Type": "application/json"
//     }, the header provides additional info about the request body
//        Content-type tells the server that the request is in a json format

//     body: JSON.stringify({
//         name: "Ali",
//         age: 20
//     }) the body contains the actual data being sent
// });

// SENDING DATA THROUGH A GET REQUEST
// NOTE GET requests dont use a body
// inatead of a body we use QUERRY PARAMETERS

// const params = new URLSearchParams();
// URLsearc params allows us to create and encode querry strings

// params.append("category", "electronics");

// const response = await fetch(
//     `https://example.com/products?${params}`
// );

// the url however wil contain https://example.com/products? category=electronics

// RECEIVING AND READING RESPONSE
// consider
// const response = await fetch("https://example.com/products")
// RESPONSE here contains the response object 
// to access the body we need to read it use JSON

// const data = await response.json()
// this reads and parses the JSON text into Javascript data 
// now DATA contains javascript objects

// ASSYNC AWAIT FETCH

// async function getProducts() {
//     try {
//         const response = await fetch("https:/example.com/products")

//         if(!response.ok) {
//             throw new Error("Failed to fetch products")
//         }
//         const data = await response.json();
//         console.log(data)
//     } catch(error) {
//         console.log(error.message)
//     }

    
// }
// getProducts()

// ARRAYS
// arrays are a data structure used to store multiple values
// in a single varaiable
// syntax
// let variableName = {}
let fruitss = ["Apple","Orange","Mango"]
console.log(fruitss)
// ACCESSING  ARRAY ELEMENTS
// we can access array elements using indexes
// Array element index is counted from [0]
console.log(fruitss[0])
console.log(fruits[1])
console.log(fruitss[2])

// MODIFYING ARRAY ELEMENTS

fruitss[1] = "Banana"
console.log(fruitss)
fruitss[3] = "Pineapple"
console.log(fruitss)

// THE LENGTH PROPERTY
// it tells us how many elements an array contains
let basket = ["Sweets","Choco","Milk","Eggs"]
console.log(basket.length)
console.log(basket.length-2)

// ACCESSSING THE LAST INDEX WITH AT(-)
console.log(basket.at(-1))
console.log(basket.at(2))

// ARRAY METHODS
// PUSH adds element to the end
basket.push("Shirts")
console.log("Adding element to th end", basket)

// POP removces element from the end
basket.pop()
console.log(basket)
// UNSHIFT adds element to the beginning
basket.unshift("Straws")
console.log("adds element at the start",basket)

// SHIFT()
basket.shift()
console.log(basket)

// EXTRACTING METHODS
// splice() allows us to add remove and replace elements
// syntax
// array.splice (start,deleteCount, itemToAdd)
// REMOVING ELEMENTS
const siblimgs = ["Sumeya","Abdul","Tasnim","Moha"]
siblimgs.splice(1,2)
console.log(siblimgs)

// ADDING ELEMENTS
siblimgs.splice(1,0,"Hodan")
console.log(siblimgs)

// REPLACING ELEMENTS
siblimgs.splice(1,1,"Safia")
console.log(siblimgs)
siblimgs[0] = "Omar"
console.log("easier way to replace element", siblimgs)

// SLICE
// it extracts a portion of an array and returns that
let course = ["Html","Css","Javascript"]
let selectedCourse = course.slice(0,2)
console.log(selectedCourse)

// LOOPING THROUGH ARRAYS
// using for...loop
// syntax
// for(initialize;condition;increment)
const days = ["Monday","Tuesday","Wednesday","Thursday","Friday"]
for(let i=0; i<=days.length; i++) {
    console.log(days[i])
}

// FOR...OF loop
// syntax
// for (let value OF iterable)

for(let day of days) {
    console.log("Days of the week",   day)
}

// FOR EACH
days.forEach(function(day) {
    console.log("using for each",   day)
})

// CONCAT
let fruit = ["Apple","Melon","Pea"]
const vegies = ["Carrot","Spinach"]

let foods = fruits.concat(vegies)
console.log(foods)

// Map creates a new array by transforming elements

let numbers = [1,2,3,4]

let doubledNo = numbers.map(function(num) {
    return num * 2
})
console.log("Returns a new array",  doubledNo)

// Filter create a new array containing elements that pass a condition

let numberss = [10,15,20,25,30];

let evenNumbers = numbers.filter(function(num) {
    return num % 2 === 0;
});
console.log("evennumbers",  evenNumbers)

// FIND retuns the first element that passes a conditiion

let ages = [18,20,22,24,26]

let updatedAge = ages.find(function(age) {
    return age>20
})
console.log(updatedAge)

// REDUCE reduces accumulated value into 1

let integers = [10,20,30]

let total =integers.reduce(function(sum,num) {
    return sum + num
}, 0)
console.log(total )