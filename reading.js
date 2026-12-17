// let button = document.getElementById("myButton");

// button.addEventListener("click", function (event) {
//   console.log(event.target);
// });
// let username = document.getElementById("username");
// username.addEventListener("input", function () {
//   console.log(username.value);
// });

// let form = document.getElementById("myForm");

// form.addEventListener("submit", function (event) {
//   event.preventDefault();

//   console.log("Form submitted!");
// });

// // NORMAL FUNCTION
// // function greet() {
// //     return "Hello"
// // }
// // console.log(greet())

// // ASSYNC FUNCTION
// async function greet() {
//   return "Hello";
// }
// console.log(greet());

// // USING THEN

// async function salamu() {
//   return "Hello";
// }
// salamu().then(function (result) {
//   console.log(result);
// });

// async function greet() {
//   let message = await Promise.resolve("Heey");
//   console.log(message);
// }
// greet();

// // AWAIT
// // AWAIT IN REGULAR FUNTION (await is only used inside async functions)
// // function getName() {
// //     let name = await Promise.resolve("Alex")
// //     console.log(name)
// // }
// // getName()

// async function getName() {
//   let name = await Promise.resolve("Alex");
//   console.log(name);
// }
// getName();

// // USING ARROW FUNCTIONS
// const getAge = async () => {
//   let age = await Promise.resolve(20);
//   console.log(age);
// };
// getAge();

// class Student {
//   async getName() {
//     return "Ahmed";
//   }
// }

// // ASYNC CLASS
// // class student {
// //     async methodName() {
// //         // CODE HERE
// //     }
// // }

// // let student = new Student();

// // let result = student.getName();

// // console.log("names",result);
// async function getName() {
//   return "Ahmed";
// }
// console.log(getName());
// async function displayName() {
//   let name = await getName();
//   console.log(name);
// }
// displayName();

// async function firstName() {
//   return "Omar";
// }
// console.log(firstName());

// firstName().then((name) => {
//   console.log(name);
// });

// async function getStudent() {
//   let student = await Promise.reject("Student not found");

//   console.log(student);
// }

// getStudent();

// // what if rejection takes time
// function getStudent() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       reject(new Error("Student not found"));
//     }, 3000);
//   });
// }
// async function displayStudent() {
//   let student = await getStudent();

//   console.log(student);
// }

// displayStudent();

// // USING TRY CATCH
// async function getStudent() {
//   try {
//     let student = await Promise.reject("Student not found");

//     console.log("Student:", student);
//   } catch (error) {
//     console.log("Error:", error);
//   }

//   console.log("Finished!");
// }

// getStudent();

// // USING TWO ASYNC OPERATIONS

// async function getData() {
//   try {
//     let name = await Promise.resolve("Ahmed");
//     console.log(name);

//     let age = await Promise.reject("Age unavailable");
//     console.log(age);
//   } catch (error) {
//     console.log(error);
//   }

//   console.log("Done!");
// }

// getData();

// // USIG CATCH
// // async function getStudent() {
// //   let student = await Promise.reject("Student not found")
// // }
// // getStudent().catch(error => {
// //   console.log(error)
// // })
// async function getData() {
//   try {
//     let results = await Promise.all([
//       Promise.resolve("Ahmed"),
//       Promise.resolve(20),
//       Promise.resolve("JavaScript"),
//     ]);

//     console.log(results);
//   } catch (error) {
//     console.log(error);
//   }
// }

// getData();

// SETTING BODY
const resonse = await fetch("https://example.com /orders", {
  method: "POST",

  body: JSON.stringify({
    username: "Ahmed",
    product: "Wireless Headphones",
    quantity: 2
  })
}) 
// console.log(await resonse.clone().text() )

// SETTING THE HEADER
const response = await fetch("https:// example.com", {
method: "POST",

headers: {
  "content-Type": "application/json"
},
body: JSON.stringify({
    username: "Ahmed",
    product: "Wireless Headphones",
    quantity: 2
  })
})

// USING HEADER OBJECTS
let myResponse = await fetch("https://example.com", {
  method:"POST",
  headers: myheaders
})


const myheaders = new Headers();
myheaders.append("cont-Type", "application/json")