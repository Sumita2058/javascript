//for loop
// for(initialization; condtition; increment/decrement){
//     code to be executed
// }

// for (i=10; i>0; i=i - 1){
//     console.log(i) //0 1.....10  false = terminate
// }

//while loop
// let i = 0;
// while(i < 10){
//     console.log(i);
//     i++;
// }

//do while loop 
// let i = 1;
// do {
//    console.log(i);
//    i++;
// } while ( i < 10);


//task wap to authorized atm pin using while condition
//  let i = 321;
//  while(i = 321){
//   console.log("access granted");
//  }
//    while(i =! 321){
//     console.log("access denied")
//    }

let userpin = 1234;
let enteredpin =""
while(enteredpin !== userpin){  //1234!==1234
  enteredpin = Number(prompt("enter your pin"))

   if (enteredpin !== userpin){
    console.log("invalid pin")
   }
}
console.log("acess granted")