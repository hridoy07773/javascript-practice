const express= require("express")

const app = express()

app.use(express.json())

app.get("/",function(req,res,next){
    next()
})

const notes = [];

app.post("/notes",function(req,res){
    

    const note = req.body.note;
    notes.push(note)

    res.json({
        msg:"done"
    })


})





app.get("/notes",function(req,res){
     res.json({
          notes
     })
    
})


app.get("/",function(req,res){
    res.sendFile("/home/hridoy/writing_codefrdiry/forntend/index.html")
})

app.listen(3000)