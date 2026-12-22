// let a=20;
// let b=40;
// let boole=true;
// // let result;
// let value=null;
// const country="India";
// // b=90;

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

// object loop
// let data ={
//     name: "john",
//     age: 24,
//     dep:"dev"
// }
// for(let i in data)
// {
//     console.log(data[i])
// }


// let excel=[
//     {name: "john",
//     age: 20,
//     dep:"testing"
//     },
//     {name: "mano",
//     age: 23,
//     dep:"dev"
//     },
//     {name: "suresh",
//     age: 30,
//     dep:"senior dev"
//     }
// ]
// for(let i=0; i<excel.length; i++){
//     console.log(excel[i].name)
//     console.log(excel[i].age)
//     console.log(excel[i].dep)
//     console.log("")
// }


// let data=[
//     {name:"laptop", model:"dell", ram:16},
//     {name:"mobile", model:"redmi", ram:8},
//     {name:"tv", model:"google"}
// ]
// for(let i=0; i<data.length; i++)
// {
// console.log(data[i])
// console.log(data[0].name)
// console.log(data[2].ram)
// console.log(data[1].model)
// }



// function data1(){
//     let data1="fixed"
//     console.log(data1)
// }
// data1();
// data1="not fixed"
// console.log(data1)

// let data={
//     person: "student",
//     age: 20,
//     dep:"CSE"

// };
// for(let i in data)
// {
//     console.log(data[i])
// }
// map reduce filter and promises async await 

//map
// // without map 
// let a=[10,20,30,40]
// {
//     let result=[];
//     for(let i=0; i<a.length; i++)
//     {
//         result= (a[i])*2;
//         console.log(result)
//     }    
// }

//
// let a1=[10,20,30,40]
// for(let i=0; i<a1.length; i++)// without map
// {
//     console.log(a1[i])
// }

//using map

// let a=[10,20,30,40]
// let result=a.map(function(num)// with map
// {
//     return num+5;
// }
// )
// console.log(result)

// using arrow function in map

// let a=[10,20,30]
// let res=a.map(num => num*2)
// console.log(res)

// let a=[
//     {name:"rama", age: 20, gender:"female"},
//     {name:"radha", age: 23, gender:"female"},
//      {name:"ravi", age: 30, gender:"male"}
// ]
// let res= a.map(function(num)
// {
    
//     return {name:num.name,
//         age: num.age,
//         gender: num.gender
//     }
// })
// console.log(res)

// let a=[{name:"ravi", sal:25000, gen:"male"},
//     {name:"rama", sal:28000, gen:"female"},
//     {name:"rau", sal:20000, gen:"male"}
// ]

// let res=a.map(function(num){
    
// return{
//     name: num.name,
//     sal: num.sal,
//     bonus: num.sal*0.10
// }
// })
// console.log(res)

// let arr=[1,2,3]

// function double(x){
//     return x*2
// }
 
// let up= arr.map(double);
// console.log(up)

//

// let a1=[10,20,30]

// function triple(x){
//     return x*3;
// }

// let obj= a1.map(triple)
// console.log(obj)

// //binary

// let obj1= arr.map(function binary(x){   // function name all can mention in map(//here//)
//     return x.toString(2)
// })
// console.log(obj1)


// let obj2= arr.map((x)=> x**2)// arrow method
// console.log(obj2)


//*************filter function************


// let a=[2,3,4];
// let op=a.filter(function isOdd(x){// filtering odd values
//     return x%2
// })
// console.log(op)

// let op1= a.filter(function isEven(y){// filtering even values
//     return y%2===0
// })
// console.log(op1)

// let op2=a.filter(function isGreater(z){// filtering grater than 3 
//     return z>3
// })
// console.log(op2)

// // arrow method 
// let op3= a.filter((x)=> x<3)/ filtered if x is less than 3
// console.log(op3)

//********reduce**** */
let arr=[2,3,4,5]

function findsum(arr){
    let sum=0
    for(let i=0; i<arr.lenght;i++)
    {
        sum=sum+ arr[i]
    }
    return sum
}
console.log(findsum(arr))

// reduce takes 2 parameters accurate and current



let one=arr.reduce(function(acc, curr){
    acc=acc+curr
    return acc
},0)// current represents current values in array
console.log(one)