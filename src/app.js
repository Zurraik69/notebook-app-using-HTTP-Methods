const express = require("express")

const app = express()

// Createing a Notes app
const notes = []

app.use(express.json())

// frontend se server ke taraf deta bhejna hai 

app.post("/notes",(req,res)=>{
    notes.push(req.body)
    res.status(201).json({
        message:"Notes created Successfully"
    })
})

// server se koi data lena hai to get use karte hai 

app.get("/notes",(req,res)=>{
    res.status(200).json({
        message:"Message fetched successfully",
        notes:notes
    })
})

// server ka koi data delete krnaa hai to delete use karte hai 

app.delete("/notes/:index",(req,res)=>{
    const index = req.params.index

    delete notes[index]

    res.status(200).json({
        message: "Note deleted successfully"
    })
})

// server pe  koi data hai pahle se hame use update karna hai to patch method ka use krenge

app.patch("/notes/:index",(req,res)=>{
    const index = req.params.index
    const description = req.body.description

    notes[index].description = description

    res.status(200).json({
        message: "Note updated successfully"
    })
})

module.exports = app