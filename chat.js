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

// let emp=[{name:"ajay", sal:20000},{name:"ramu", sal:25000}]
// let res1=emp.map(function(num, index){
//     return {
//         id: index+1,
//         num
//     };
// })
// console.log(res1)

// =====
//  let res=emp.map(num=>{
//     num.sal=30000// modifying salary in objects
//    return num

//  })
//  console.log(res)

//*********... method */

// let res=emp.map(num=>{
//     return{
//     ...num, // copies the object's enumerable properties into a new object.
//     salary:40000
//     }
// })

// let res= emp.map(num=>({
//         name:num.name,
//     bonus: num.sal*2
// }
// ))
// console.log(res)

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

// let obj=[{name: "remo", sal:2500, age:23},{name:"ramu", sal:3000, age:25},{name:"rahu", sal:2000, age:27}]
// let res=obj.filter(num=>
// {
//     return num.sal>2500 && num.age>23

// })
// console.log(res)

// // arrow method 
// let op3= a.filter((x)=> x<3)/ filtered if x is less than 3
// console.log(op3)


// let num= [2,3,4,5]
// let output= num.filter(function(x){
//     return x>3
// })
// console.log(output)
 
// let output1= num.filter((x)=>x==3)
// console.log(output1)

// let am=[10,20,10,30,40,50,50]
// let res=am.filter(function(num, index, arr){
//     return arr.indexOf(num)===index // 
// })
// console.log(res)

//********reduce**** */
// let arr=[2,3,4,5]

// function findsum(arr){
//     let sum=0
//     for(let i=0; i<arr.lenght;i++)
//     {
//         sum=sum+ arr[i]
//     }
//     return sum
// }
// console.log(findsum(arr))    

// // reduce takes 2 parameters accurate and current




// let one=arr.reduce(function(acc, curr){
//     acc=acc+curr
//     return acc
// },0)// current represents current values in array
// console.log(one)

// let sal=[2000,3000,1000]
// let res= sal.reduce(function(sum, num){
//     return sum+num
// },0)
// console.log(res)


// callback function

// let name="hello";
// console.log("hello")
// setTimeout(function (){

// console.log("good morning")

// },5000)

// let cart=["shoes","box", "pencil"];

// createOrder(cart,function(){
//     console.log("here is your order")
//     proceedToPayment(function (){
//         console.log("payment done succesfully")
//         showOrderSummary(function(){
//             console.log("here is your orderID")
//             updateWallet( )
// })// call after done with payment
// })
// })// to update wallet //  reflect only after summary

//inversion of control


// function first(name, callBack){
//     console.log("hello"+name)// 
//     callBack();
// }
// function last(){
//     console.log("bye")
// }
// first("john",last);


//***********promises

// let cart=["pen","pencil","paints","brushes"]

// createOrder(cart,function order(){
// proceedToPayment(orderID)
// })
// // inversion of control
// //{data: undefined}// promise is alway empty 
// // createOrder(cart) will return as promise(empty object), the promise object will fill data automatically

// const promise=createOrder(cart)

// promise.then(function order(){
// proceedToPayment(orderID)
// })

    // let link="https://github.com/chatbucketpvt/Learning"

    // let user=fetch(link);
    //  console.log(user)

    //  user.then(function(data){
    //     console.log(data)
    //  })


// let cart=["pen","pencil","paints","brushes"]

// createOrder(cart, function(orderID){

//     proceedToPayment(orderID, function(PaymentInfo){

//         showOrderSummary(PaymentInfo, function (){
//             updateWalletBalance()
// })
// })
// })

// const promise= createOrder(cart)
// promise.then(function(orderID){
//     proceedToPayment(orderID)

// })


// createOrder(cart)
// .then(function(orderID){

//    return proceedToPayment(orderID)
// })
// .then(function(PaymentInfo){

//    return showOrderSummary(PaymentInfo)
// })
// .then(function(PaymentInfo){

//    return updateWalletBalance(PaymentInfo)
// })


//call back function

// createOrder(cart, function(orderID){
//     ProceedToPayment(orderID, function(paymentinfo){
//         showOrderSummary(paymentinfo, function(){
//             updateWalletBalance(ordersummary)           
//         })
//     })
// })

// // promise object

// createOrder(cart)
// .then(function(orderID){
//   return  ProceedToPayment
//     .then(function(paymentinfo){
//        return showOrderSummary
//         .then(function(ordersummary){
//            return updateWalletBalance
//         })
//     })
// })



// create a promise and error handling and promise chaining

// let cart=["pen","pencil","paints","brushes"]
// let promise= createOrder(cart); // consumer part

// promise.then(function(orderID){
//     console.log(orderID)
// })
//     .catch(function(error){
//         console.log(error.message)
//     })


// function createOrder(cart){
//     let pr= new Promise(function(resolve, reject){
//         if(!validateCart(cart)){
//             let err= new Error("caught error");
//             reject(err);
//             return
//         }
//             let orderID="123"
//             if(orderID){
//                 resolve(orderID)
//             }
//     })
//     function validateCart(cart){
//         return cart.length>0

//     }
//     return pr;
// }




// let prcart=["laptop","mobile","cpu"]

// let prom= createOrder(prcart)

// prom.then(function(orderID){
//     console.log(orderID)
// })
// .catch(function(error){
//     console.log(error.message)
// })

// // producer part

// function createOrder(orderID){

//     let prm= Promise(function(resolve, reject){
//         if(!validateCart(cart)){
//             let er= new Error("caught error")
//             reject(er)
//             return
//         }
//         if(validateCart(orderID))
//             let 
//     })
    

// }


// 4 promise APIs in promise 


// let p1= new Promise(function(resolve, reject){
//     setTimeout(function(){
//         resolve("p1 success")
//     },3000)

// })
// let p2= new Promise(function(resolve, reject){
//     setTimeout(function(){
//         resolve("p2 success")
//     },1000)

// })
// let p3= new Promise(function(resolve, reject){
//     setTimeout(function(){
//         resolve("p3 success")
//     },2000)

// })

// Promise.all([p1, p2, p3])// api calls also
// .then(function(result){
//     console.log(result)
// })
// .catch(function(error){
//     console.log(error)
// })



//if one of promise get failed

// let p1= new Promise(function(resolve, reject){
//     setTimeout(function(){
//         resolve("p1 success")
//     },3000)

// })
// let p2= new Promise(function(resolve, reject){
//     setTimeout(function(){
//         resolve("p2 success")
//     },1000)

// })
// let p3= new Promise(function(resolve, reject){
//     setTimeout(function(){
//         reject("p3 failed")
//     },2000)

// })

// Promise.all([p1, p2, p3])// api calls also
// .then(function(result){
//     console.log(result)
// })
// .catch(function(error){
//     console.log(error)
// })



// promise.allSetteled api


// let p1= new Promise (function(resolve, reject) {
//     setTimeout(function(){
//         reject("p1 error")
//     },5000)
// })

// let p2=new Promise(function(resolve, reject){
//     setTimeout(function(){
//         reject("p2 error")
//     },2000)
// })

// let p3=new Promise(function(resolve, reject){
//     setTimeout(function(){
//         reject("p3 error")
//     },1000)
//     })


// let prm=Promise.allSettled([p1,p2,p3])

// .then(function(result){
//     console.log(result)
// })
// .catch(function(error){
//     console.log(error)
// })



// promise.race() api


// let p1= new Promise(function(resolve, reject){
//     setTimeout(function() {
//         resolve("p1 success")
// }, 1000)
// })

// let p2= new Promise(function(resolve, reject){
//     setTimeout(function(){
//         reject("p2 failed")
//     },5000)
// })

// let p3= new Promise(function(resolve, reject){
//     setTimeout(function(){
//         resolve("p3 succcess")
//     },3000)
// })

// let prm= Promise.race([p1, p2, p3])
// .then(function(result){
//     console.log(result)
// })
// .catch(function(error){
//     console.log(error)
// })


// promise.any api


// let p1= new Promise(function(resolve, reject){
//     setTimeout(function(){
//         resolve("p1 failed")
//     }, 2000)   
// })
// let p2= new Promise(function(resolve, reject){
//     setTimeout(function(){
//         reject("p2 failed")
//     }, 1000)   
// })
// let p3= new Promise(function(resolve, reject){
//     setTimeout(function(){
//         reject("p3 failed")
//     }, 3000)   
// })

// let prm= Promise.any([p1, p2, p3])
// .then(function(result){
//     console.log(result)
// })
// .catch(function(error){
//     console.log(error)
// })

//  promise= new Promise((resolve,reject)=>{

//     let paymentdone= false;
//     if(paymentdone){
//         resolve("payment done successfully")
//     }
//     else{
//         reject("payment failed!!")
//     }
// })

// const prom=promise.then((data)=>{
//         console.log(data)
//     })
// promise.catch((error)=>{
//         console.log(error)
//     })



// async function greet(){
//     console.log("hello")
// }
// greet();


// function getData() {

//     return new Promise((resolve) => {

//         setTimeout(() => {
//             resolve("Data received");
//         }, 2000);

//     });

// }

// async function displayData() {

//     console.log("1. Starting");

//     let result = await getData();

//     console.log("2.", result);

//     console.log("3. Completed");

// }

// displayData();




// function data(){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve("data received")

//         },3000)
//     })
// }
// async function greeting() {
//     console.log("1.starting")
//         let promise=await data()
//     console.log("processing")
//     console.log("ending")
// }

// greeting();

// function getData() {

//     return new Promise((resolve) => {

//         setTimeout(() => {
//             resolve("Data received");
//         }, 2000);

//     });

// }

// async function displayData() {

//     console.log("1. Starting");

//     let result = await getData();

//     console.log("2.", result);

//     console.log("3. Completed");

// }

// displayData();

// console.log("4. Outside function");


let num=[1,1,2,2,2,3,4,4]
let count={}
for(let i=0;i<num.length;i++){
    let val=num[i];
    if(count[val]){
        count[val]++
    }
    else
        count[val]=1
}
console.log(count)

// original value

let unique=[]
let duplicate=[]
for(let i=0;i<num.length;i++){
    
    if(!unique.includes(num[i])){
        unique.push(num[i])
    }
}
console.log(unique)


for(let i=0;i<num.length;i++){
    let n=num[i]
    if(count[n]>1 && !duplicate.includes(n))
        duplicate.push(num[i])
    
}
console.log(duplicate)