let fs = require ("fs")

class Coin{
    constructor(name,price,amount){
        this.name = name ,
        this.price = price,
        this.amount = amount

    }
    value (){
        return this.price * this.amount

    }
    isBig(){
        let val = this.value()
        return val >1000
    }
} 

// let c1 = new Coin ("BTC",70000,0.5)
// let c2 = new Coin ("eth",100,1000)
// let c3 = new Coin ("SOL",50,1)

// let coins = [c1,c2,c3]


// let coinFIlter = coins.filter (function (c){
//         return c.isBig()
// }).map (function(c){
//     return c.name + " value is " + c.value()
// })

// console.log(coinFIlter)

// 



// problem no 2


function readfileAsync (file,encodeing){
    return new Promise(function(resolv,reject){
        fs.readFile(file,encodeing,function(err,data){
            if (err){
                reject(err)
            }else{
                resolv(data)
            }

        })

    })
}

async function main() {
     try{ let c = await readfileAsync("coins1.txt","utf-8")
        let dataSplit=c.split("\n")
        let conVmap = dataSplit.map(function(d){

            let sp = d.split(",")
            let string = sp[0]
            let price = Number(sp[1])
            let amount = Number(sp[2])
               

            return new Coin (string,price,amount)

        }
          

        )
        console.log(conVmap)
        

     }catch (e){
        console.log("error while running ")
     }
      
    
}

main()