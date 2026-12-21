let a=20;
let b=40;
let boole=true;
// let result;
let value=null;
const country="India";
// b=90;

// arthmetic operaators
// console.log(a+b)
// console.log(a-b)
// console.log(a*b)
// console.log(a/b)
// console.log(a%b)
// console.log(a**2)
// console.log(b**2)


// checking datatype
// console.log(country);
// console.log(typeof country);
// console.log(typeof a);
// console.log(typeof value);
// console.log(typeof result);

// let age = 25;

// console.log(age > 18 && age < 60);
// console.log(age > 18 || age < 10);
// console.log(!(age > 18));

// object
// let user={name: "ravi"};
// console.log(typeof user)


// if condition
// if(b>30){
//     console.log("eligible");
// }
// else if(b>=25){
//     console.log("verdit")
// }
// else{
//     console.log("not eligible")
// }

// loops
//  for(let i=1; i<=10;i++)
//  {
//     // if(i==5)
//     //     break;
//     // console.log(i);
//      if(i==5 || i==7)
//         continue;
//     console.log(i);
//  }

// let i=1;
//  while(i<=10){
//     console.log(i)
//     i++;
//  }

// nestedloop
// for(let i=1; i<=4; i++)
// {
//     for(let j=1; j<=3; j++)
//     {
//         // for(let k=1; k<=2; k++)
//         // {
//             console.log(i, j)
//         // }
//     }
// }


//array
// let arr=[1, 2, 3];

// function name()
// {
//     console.log("hello")
// }
// name()

// function result(name)
// {
// console.log(name+ " karthik");
// }
// result("hello");

// function para(a,b)
// {
//     return a+b;
// }
// let res= para(20,30);
// console.log(res);

// const add=(a1,b1)=>
// {
//  return a1*b1;
// }
//  console.log(add(10, 20))

// const add=(a1,b1)=>a1+b1
// console.log(add(20,30))

// let fruits=["apple", "banana", "mano"]
// fruits[1]="orange"
// fruits.push("banana")// add last
// fruits.unshift("papaya")// add infront
// fruits.pop()//removes last
// fruits.shift()// removes first
// console.log(fruits)
// console.log(fruits[1])
// console.log(fruits.length)

// let numbers = [10, 20, 30, 40, 50];

// console.log(numbers.indexOf(20));
// console.log(numbers.lastIndexOf(50));
// console.log(numbers.slice(1,2))
// numbers.splice(2,3);
// console.log(numbers)

// let arr=["kavya", "namratha", "pinky"]
// for(let i=0; i<arr.length; i++){
//     console.log(arr[i])
// }

// let data ={
//     name: "john",
//     age: 24,
//     dep:"dev"
// }
// for(let i in data)
// {
//     console.log(data[i])
// }


let excel=[
    {name: "john",
    age: 20,
    dep:"testing"
    },
    {name: "mano",
    age: 23,
    dep:"dev"
    },
    {name: "suresh",
    age: 30,
    dep:"senior dev"
    }
]
for(let i=0; i<excel.length; i++){
    console.log(excel[i].name)
    console.log(excel[i].age)
    console.log(excel[i].dep)
    console.log("")
}