const fs = require ("fs");

// fs.readFile("a.txt", "utf-8",function(err,data){
//     console.log(data)})


// promisess
// function promisesFsreadFile(){

// }

// promisesFsreadFile("a.txt","utf-8").then(function(data){
//     console.log(data)
// }).catch(function(err){
//     console.log("data is err")
// })

// cretaing async promisew set time out

// function setTimeoutPromiss (delay){
//     return new Promise (function(res,rej){
//        setTimeout  (function (){
//         res()

//        },delay)

//     })
// }



// setTimeoutPromiss(3000).then (function(){
//     console.log("hii hridoy")
// })

// // now creating async delay msg
// function delayMassage (msg ,time){
//     return new Promise (
//         function (res,rej){
//             setTimeout(function(){
//                 res(msg);
//             },time)
//         }
//     )
// }

// delayMassage("hrid",10000).then(function(){
//     console.log("jiii")

// })


// WHRITING FS.REDFILE PROMISIFIED

// function fsReadfilepromis(fname , utfs){
//      return new Promise (function(resolv,reject){
//         fs.readFile(fname,utfs,function(err,data){
//            if (err){
//             reject(err)
//            }  else {
//             resolv(data)
//            }

             
//         })
//      })
// }

// fsReadfilepromis("a.txt","utf-8").then(function(data){
//     console.log(data)
// }).catch(function(err){
//     console.log(err)
// })


// test 6/3   product
// class  Product {
//     constructor(name,price,quantit){
//         this.name = name,
//         this.price = price,
//         this.quantit = quantit 
//     }

//     totalValue(){
//         return this.price * this.quantit
//     }
//     isEpensive(){
//         let ex = this.totalValue();
//         return ex >1000
//     }
// }

// let p1 = new Product ("laptop",1,2000)
// let p2 = new Product ("phone",2,2000)
// let p3 = new Product ("mouse",1,1100)
// let p4 = new Product ("keyboard",1,200)

// let proDucts = [p1,p2,p3,p4]

// let filterProductMap = proDucts.filter(function(p){
//     return p.isEpensive()
// }).map(function(p){
//     return p.name +  " total value is " +  p.totalValue()
//  })
//  console.log(filterProductMap)


// fs,readfile promise

// function fsReasFilePromise (fileName,utf){
//     return new Promise (function(resolv,reject){
//         fs.readFile(fileName,utf,function(err,data){
//             if (err){
//                 reject(err)
//             }else{
//                 resolv(data)
//             }
//         })
//     })

// }


// fsReasFilePromise("a.txt","utf-8").then (function(data){
//     console.log(data)
   
// }).catch(function(err){
//     console.log("you failed")

// })


// low code

// function fsreadfileasyng(fileName,utfs){
//     return new Promise (function(rs,rj){
//         fs.readFile(fileName,utfs,function(err,content){
//             if (err){
//                 rj(err)
//             }else{
//                 rs(content)
//             }
//         })
//     })
    
// }

// fsreadfileasyng ("a.txt","utf-8").then (function(data) {
//         console.log(data)

// }).catch(function(erre){
//     console.log("your data in not thare")
// })

// hard task

// class Coin {
//     constructor(name,price,amount){
//         this.name = name ,
//         this.price = price,
//         this.amount= amount

//     }
//     value(){
//         return this.price * this.amount;
//     }
//     isBig(){
//         let val= this.value()
//         return val >1000;
//     }
// }


// function fsreadfileasyng(fileName,utfs){
//     return new Promise (function(rs,rj){
//         fs.readFile(fileName,utfs,function(err,content){
//             if (err){
//                 rj(err)
//             }else{
//                 rs(content)
//             }
//         })
//     })
    
// }

// fsreadfileasyng ("coins.txt","utf-8").then (function(data) {
//     let line = data.split("\n")
//         let coins = line.map(function(l){
//             let cl = l.split(",")
//             let name = cl[0];
//             let price = Number(cl[1]);
//             let amount = Number(cl[2])

//             return new Coin(name,price,amount)

//         })
//         console.log(coins)

// }).catch(function(erre){
//     console.log("your data in not thare")
// })



// async learning 

// function fsreadfileasyng(fileName,utfs){
//     return new Promise (function(rs,rj){
//         fs.readFile(fileName,utfs,function(err,content){
            

//             if (err){
//                 rj(err)
//             }else{
//                 rs(content.trim())
//             }
//         })
//     })
    
// }

// async function main() {
//    let data1 = await fsreadfileasyng ("coins.txt","utf-8")
//    let  datasplit = data1.split("\n")
//    let mapdata = datasplit.map (function(line){
//     return line.trim();
//    })
//     console.log(mapdata)
// }
// main();

//  new 10/3
function cleanfile(filepath){
   return new Promise(function(resolv,reject){
    fs.readFile(filepath,"utf-8",function(err,content){

        if (err){
            reject(err)
        }else{
        let contents = content.trim();
        fs.writeFile(filepath,contents,function(err){
            if(err){
                reject()
            }else{resolv();

            }
            
            
        })}
    })
   }) 
}

// cleanfile("coins.txt","utf-8").then(function(content){
//     console.log("file hasbeen clean ")

// }).catch(function(e){
//     console.log("error while reading")
// })

// async function main() {
//    try { await  cleanfile("coins.txt");
//     console.log("done cleaning ")}catch (e){
//         console.log("erroe while fucking")
//     } 
// } 

// main()

// promises wqith async for full task

async function clearManyfile(prefix){
    await cleanfile(prefix + ".txt")
        

}


async function main (){
    let  afp = await clearManyfile("coins")
    console.log("we are done")
}
main()