// let fabCollor = "black";
// const hight = 5.11;
// let likePizza = true;

// console.log(fabCollor,hight,likePizza)

// let city = "Dhaka";
// const population = 20000000;
// let isCapital = true;


// console.log(city, population, isCapital);

// const age = 25;
// let isAdult = true;

//  age = "26";

// console.log(age, isAdult);




// function  greet(nameofPersion){
//     console.log("kamon aso" + nameofPersion);
//     console.log("ki koro tumi" + nameofPersion);

// }
// let firstName = "mizanur";
// let firstName2 = "rahaman";


// greet(firstName)
// greet(firstName2)

// function test() {
//     console.log("Start");
//     return 4;

// }

// let x = test();
// console.log(x);



// function isLegal(age,area){
//     if (age>=18,area ==="kawkhali"){
//        console.log( "you are allowed to vote ")
//     }else{
//         console.log("you are not allowed")
//     }
// }

// isLegal(19,"kahali")

// function canDrive(age,country){
//     if (age >= 18 && country==="Bangladesh"){
//         console.log("you can drive")
//     }else{
//         console.log("you can not drive")
//     }
// }

// for (let i = 1 ; i<=25; i++){
//     canDrive(i,"Bangladesh")

// }
// // test today
// function likeFood(food){
//     if (food ==="pizza"){
//         console.log("i love"+food)
//     }else{
//         console.log("i do not like"+food)
//     }
// }
// likeFood("pizza")
// likeFood("burger")

// /test 2

// function canVote (age ,city){
//     if(age>=18 && city ==="Dhaka"){
//         return ("allowed")
//     }else{
//         return ("not alloweed")
//     }
// }

// console.log(canVote(20, "Dhaka"))
// console.log(canVote(16, "Dhaka"))
// console.log(canVote(19, "Chittagong"))

// // test 3
// function checkDriving(age){
//     if (age>=18){
//         console.log(age +"can drive")
//     }else{
//         console.log(age + "can not drive"
//         )
//     }
// }
// for (let i = 10; i<=21;i++){
//     checkDriving(i)
// }
// //new
// function checkDriving(age){
//     if (age>=18){
//         console.log(age  + " can drive")
//     }else{
//         console.log(age  + " can not drive"
//         )
//     }
// }

// let driver = {
//     name:"hridoy",
//     age : 19
// }
// let driver2 ={
//     name : "moon",
//     age :16
// }

// checkDriving(driver.name,driver.age)
// checkDriving(driver2.name,driver2.age)

// 23/2/26

// let user = [344,3344,65656];
// for (let i = 0;i<= user.length;i++){
//     console.log(user[i])
// }
// lerning
//  function isLegal (user){
//     if (user.age>=18){
//         console.log(user.name + "you are allowed to vote ")
//     }else {
//         console.log(user.name + "you are not allowed")
//     }
//  }



// let user =[{
//     name:"hridoy",
//     age : 26,
//     pass : "ihufhj"
// },{
//     name : "hamaima",
//     age : 22,
//     pas : "jhjk"
// }]

// for (let i = 0;i<user.length;i++){
//     isLegal(user[i])
// }

// test 1
// function checkPass (student){
//     if (student.marks<=50){
//         console.log(student.name + "faild")
//     }else{
//         console.log(student.name + "passed")
//     }
// }

// let students =[{
//     name : "rafi",
//     marks : 80,
// },{
//     name : "nila",
//     marks : 45,
// },{
//     name : "karim",
//     marks : 60,
// }
// ]

// for (let i = 0; i<students.length;i++){
//     checkPass(students[i])
// }

// // test 2

// function checkAdult(person){
//     if (person.age>=18){
//         console.log(person.name + "is an adult")
//     }else{
//         console.log(person.name + "is not an adult")
//     }
// }

// let people = [{
//     name :"amin",
//     age : 17
// },{
//     name : "suma",
//     age : 25
// },{
//     name :"tarek",
//     age :15
// }
// ]

// for (let i=0;i<people.length;i++){
//     checkAdult(people[i])
// }
// 
// // hardwork
// function checkPass(student){
//     if (student.marks>=40){
//         console.log(student.name + "passed")
//     }else{
//         console.log(student.name + "failed")
//     }

// }


// let students = [{
//     name :"rahim",
//     marks :45
// },{
//     name : "karim",
//     marks : 80
// },{
//     name : "sadia",
//     marks : 30
// }]

// for (i=0;i<students.length;i++){
//     checkPass(students[i])
// }

// let totalAdults = 0
// function countAdults(person){
// if (person.age>=18){
//     totalAdults++;
// }
  
// }

// let users = [{
//     name : "hridoy",
//     age :26
// },{
//     name : "Mim",
//     age :16
// },{
//     name : "rakib",
//     age : 19
// }]

// for (i=0;i<users.length;i++){
//     countAdults(users[i])
// }

// console.log(totalAdults)

//thinking 

// let expensiveProduct = 0

// function countExpensive(product){
//     if (product.price>=10000){
//         expensiveProduct++;
//     }

// }
// let products = [{
//     name : "laptop",
//     price : 50000
      
// },{
//     name : "MouseEvent",
//     price : 500
// },{
//     name : "phone",
//     price :30000
// },{
//     name : "keyboard",
//     price :1500
// }]

// for (i=0;i<products.length;i++){
//     countExpensive(products[i])
// }

// console.log("expensiveproduct " + expensiveProduct)

// let fs = require("fs");
// const a = 1;
// const b = 2;

// console.log(a)
// console.log(b)


 
// function callBack (){
//     console.log(a + b);
// }

// setTimeout(callBack ,10000)
// fs.readFile("a.txt","utf-8",function(err,content){
//     console.log(content);
// })
//NEW
// let x = 0;
// function callBack(){
//     if (x ===10){
//         console.log(x + "your 100sec")
//     }

// }
// setInterval(callBack,1000)

// TEST

// function printAdult(person){
// if (person.age >=18){
//     console.log("name " + person.name)
// }
// }
// let people = [{
//     name : "hridoy",
//     age : 18,

// },{
//     name : "nim",
//     age : 16

//     }
// ,{
//     name : "rib",
//     age :36

// }]

// for (let i = 0;i<people.length;i++){
//     printAdult(people[i])
// }



// test 3
// let x = 0;
// function pichonerCall(){

//     x= x+1
//     console.log(x)
//     if (x===5){

//         console.log("stop")
      

        
//     }

// }

// setInterval(pichonerCall,10000)

// prblm1

// let a = 5;
// function pchCl(){
//     a = a-1;
//     console.log(a)
//     if (a===0){
//         console.log("time out")

//         clearInterval(pchCl)

       
//     }
// }

// setInterval(pchCl,10000)

// let a = 10;
// let nm = setInterval(function(){
//     a = a-2;
//     console.log(a);
//     if (a ===0 ){
//         console.log("end")
//         clearInterval(nm)
//     }
//     )
// },1000)
// laassst dayfeb
// let a = 10;
// let nm = setInterval(function(){
//     a = a - 2 ;
//     console.log(a);
//     if (a===0){
//         console.log("end hua ");
//         clearInterval(nm)
//     }
// },1000)

// map arr
// let arr = [1,2,3,4,6];
// let ans = arr.map(function(i){
//     return i * 2;
// })

// console.log(ans)

// filter aRR
// let newArr = [1,2,3,4,5,6];
// let ansAns = newArr.filter(function(a){
//     return a % 2 ==0;
// })
// console.log(ansAns)


// testnum1
// let nums = [5, 12, 8, 20, 3, 15];
// let ans = nums.filter((a)=>{
//     return a >=10;
// })
// console.log(ans)
// // testNum2
// let prices = [100, 200, 300];
// let ansP = prices.map((p)=>{
//     return p *1.10;
// })
// console.log(ansP)

// testNum3
// let numbers = [1, 2, 3, 4, 5, 6, 7, 8];
// let numAns = numbers.filter((a)=>{
//      return a % 2 === 0;
// }
 

// )
// let mulAns = numAns.map((m)=>{
//     return m * 3;

// })

// console.log(mulAns)

// testnum4
// let users = [
//     {name: "Hridoy", age: 20},
//     {name: "Rahim", age: 17},
//     {name: "Karim", age: 25},
//     {name: "Sohan", age: 15}
//   ];
//   let usrageCheck = users.filter((age )=>{
    
//     return age.age >= 18
//   })

//   let userName = usrageCheck.map((nam)=>{
//     return nam.name;
//   })
// console.log(userName)

// Learnign2/3
// class me{
//   constructor (hight,ozon,name){
//     this.hight = hight;
//     this.ozon = ozon;
//     this.name = name;

//   }
  
//   gun(){
//       return this.hight * this.ozon
//     }
//     nam (){
//       return this.name ;
//     }
  
// }
// let x = new me (6,80,"hridoy")
// console.log(x.gun())
// console.log(x.nam())


// test

// class car {
//   constructor(brand,price){
//     this.brand = brand;
//     this.price = price;

//   }
//   // discount(){
//   //   return this.price * 0.80;
//   // }
//   details(){
//     let x =this.price * 0.80;
//     return this.brand  + "cost " + x;
    

//   }
// }
// let xA = new car ("benz",1000)
// console.log(xA.details())

// // console.log (xA.discount())

// 3/3/26


// class Coin {
//   constructor (name,price,amount){
//     this.name = name;
//     this.price = price;
//     this.amount = amount;
//   }
//   totalVale(){
//     return this.price * this.amount
//   }
//   summary(){
//     let pr = this.totalVale()
//     return this.name + " value is  " + pr;
//   }
// }

// let coin1 = new Coin ("btc",1000,2)
// let coin2 =new Coin ("eth",100,1)
// let coin3 = new Coin ("xrp",1,50)
  
// let coins =[coin1,coin2,coin3]
// let filter = coins.filter(function(Coin){
//   return Coin.totalVale()>1000;
// } )
// let names = coins.map(function(Coin){
//   return Coin.name;
// })
// console.log("filterd coin ", filter)
// console.log ("name ", names )


// test 
// let students = [
//     {name: "Ali", marks: 45},
//     {name: "Rafi", marks: 75},
//     {name: "Nila", marks: 60}
//   ];

//   let a = students.filter(function(students){
//     return students.marks>50;
//   })
//   let paSSedstn = a.map(function(students){
//     return students.name;
//   })
// console.log(a)
// console.log(paSSedstn)

// test 4/3
// class Product {
//     constructor (name,price){
//         this.name = name ,
//         this.price = price
//     }
//     discuntPrice(){
//         return this.price * 0.8
//     }
// }

// let p1 = new Product("trading view",20)
// let p2 = new Product("bridze ",100)
// let p3 = new Product("car ", 2000)

// let pADd = [p1,p2,p3]
// let filterProduct = pADd.filter(function(Product){
//     return Product.discuntPrice()>10;
// }).map(function(Product){
//     return Product.name;
// })

// console.log(filterProduct)

// new

// class Coin {
//     constructor (name,price,amount){
//         this.name = name ,
//         this.price = price,
//         this.amount = amount
//     }

//     totalValue(){
//         return this.price * this.amount;
//     }
//     isProfitable(){
//         return this.totalValue()>1500;
//     }
// }

// let c1 = new Coin ("btc",2000,5)
// let c2 = new Coin ("eth",10,60)

// let coins =[c1,c2]
// let coinFileter = coins.filter(function(Coin){
//     return Coin.isProfitable();
// }).map(function(Coin){
//     return Coin.name + " total is "  + Coin.totalValue();
// })

// console.log(coinFileter)

// new test Student Result System

// class Student {
//     constructor (name,marks){
//         this.name = name,
//         this.marks = marks
//     }
//     isPassed(){
//         return this.marks>= 50;
//     }
// grade(){
//     if (this.marks >=80){
//         return "A"
//     } else if (this.marks >=60){
//         return "B"
//     }else if (this.marks >=50){
//         return "c"
//     }else {
//         return "F"
//     }
// } 

// }

// let s1 = new Student("hrid",90)
// let s2 = new Student("sakibn",70)
// let s3 = new Student("lax",60)
// let s4 = new Student("moon",50)
// let s5 = new Student("har",40)

// let students = [s1,s2,s3,s4,s5]

// let filterStudent = students.filter(function(student){
//     return student.isPassed();
// }).map(function(student){
//     return student.name + " got grade "  + student.grade()
// })

// console.log(filterStudent)

// 5/3/26

class Coin {
    constructor (name,price,amount){
        this.name = name,
        this.price = price,
        this.amount = amount
    }
    totalValue(){
        return this.price * this.amount
    }
    status(){
        let val = this.totalValue();
        if (val >= 5000){
            return ("BIG")
        }
        if (val>=1000){
            return ("MID")
        }
        else{
            return("Small")
        }
    }
}

let c1 = new Coin ("BTC",2000,3)
let c2 = new Coin ("ETH",200,6)
let c3 = new Coin ("sol",20,3)
let c4 = new Coin ("DOGE",2,3)

let coins = [c1,c2,c3,c4]
let coinFilter= coins.filter(function(coin){
    return coin.totalValue()>1000;
}).map(function(coin){
    return coin.name + " value is  "  + coin.totalValue() + " and status " + coin.status()
})


console.log (coinFilter)