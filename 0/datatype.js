//console.log("sumita rai")
//primitive data type = single value store, string, number(int, float),boolean, null, undefined
//  let name = "sumita rai"
//  let address = "143 new road"
// let age = 25;
//  let isStudent = true;
//  let salary = null;
//  let faculty;

// non-primitive datatype
// stores mutiple value in key-value pair
// object
// let var-name-forobj={
//  key:value;
//  }

//  let studentDatas = [

//          {
//   name :"saina tumbrok",
//  age: 25,
//  address: "panchthar",
//  },
// {
//   name :"saina tumbrok",
//   age: 25,
//   address: "panchthar",
//  }

//  ]
//  console.log(studentDatas)
// adding the properties in string data
//  studentDatas.salary = 40000;
//  console.log(studentDatas)
//  studentDatas.name = "sabi rai"
//  console.log(studentDatas.name)

//  Array
//  let fruits = ["apple", "orange", "banana"]
//  console.log(fruits)

// let studentDatas = [
//   index = 0
//   {
//     name: "saina tumbrok",
//     age: 25,
//     address: "panchthar",
//   },
//   //index= 1
//   {
//     name: "sabina",
//     age: 25,
//     address: "panchthar",
//   },
//   //index= 2
//   {
//     name: "asmi",
//     age: 25,
//     address: "panchthar",
//   },
//   //index= 3
//   {
//     name: "rasmee",
//     age: 25,
//     address: "panchthar",
//   },
//   //index= 4
//   {
//     name: "numa",
//     age: 25,
//     address: "panchthar",
//   },
// ];
// console.log(studentDatas[0]);
// studentDatas[0].name="sumi rai"
// console.log(studentDatas);

//arrays
// let num = [1,2,3,4,5]
// console.log(num[0])

// num[0] = 6;
// console.log(num)

// num.push(100);
// console.log(num)

// num.pop();
// console.log(num)

// num.unshift(200);
// console.log(num)

//map
//let name = ['sita', 'gita', 'rita', 'mita']
//name.map(function(names){
//})

// let result = number.map(function (number)
// {
//   return number * number;
// })
// console.log(result);

//arrow function
// let square = num.map(numbers =>
//   numbers * numbers)
//   console.log(square)

// let uppercase = num.map(numbers =>
// numbers * numbers)
// console.log(uppercase)

// let odd = num.map(numbers =>
// numbers * numbers)
// console.log(odd)

// let price = [300, 400, 500, 600, 800, 1000, 2000, 3000];
//use map to show result after adding 13% vat to each price
// let pricewithVAT = price.map((price) => price * 0.13);
// console.log(pricewithVAT);
//use filter to show the price of items which are above 500
// let above500 = price.filter((price) => price > 500);
// console.log(above500);

//function functionname(){
//code to be executed}

//function without parameters
// function greet(){
//   console.log("hello, ajay sir!!")
// }
// greet()
// greet()

//arrow function
//const function-name=() => {
// code to be executed}

//  const greet =() =>{
//   console.log("hello sir!")
//  }
//  greet()

//parameter with
// const greet = (name) => {
//   console.log("hello :" + name)
// }
// greet("sir");
// greet("hello");
// greet("hii");
//add the number
// const sum = (a ,b) => {
//   result = a + b;
//   console.log("the sum of two number:" + result)
// }
// sum(10, 20);
// sum(301, 402);
// sum(408, 502);

/*wap to find out the final price of the product using 10% of
  discount rate using functin with two parameter*/

const product = (Aprice, pricewithdis) => {
  Aprice = 100;
   console.log("the price of product:" + Aprice);
  pricewithdis = Aprice * 0.1;
   console.log("the price of product:" + pricewithdis);
  result = Aprice - pricewithdis;
  console.log("the price of product:" + result);
};
product();

//callback function
function sayhello(name, callback){
  console.log("hello:" + name);
  callback()
}
function goodbye(){
  console.log("Good bye!!")
}
sayhello("ajay sir!!", goodbye)