import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express()

app.use(cors())
app.use(express.json())

const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"20030921",
    database:"test"
})


app.get("/",(req,res)=>{
    res.json("hello this is the front end!")
})

app.get("/books",(req,res)=>{
    const q = "select * from books"
    db.query(q,(err,data)=>{
        if(err) return res.json(err)
        return res.json(data)
    })
    
})

//insert new data
app.post("/books",(req,res)=>{
    const q = "INSERT INTO books (`title`,`desc`,`price`,`cover`) VALUES (?)";
    const values =[
        req.body.title,
        req.body.desc,
        req.body.price,
        req.body.cover,
    ];

    db.query(q,[values],(err,data) => {
        if (err) return res.json(err);
        return res.json(data);
    }) 

})

app.delete("/books/:id",(req,res)=>{
    const bookId = req.params.id;
    const q = "DELETE FROM books WHERE id = ?"
    db.query(q,[bookId],(err,data) => {
        if (err) return res.json(err);
        return res.json(data);
    }) 

})

app.put("/books/:id",(req,res)=>{
    const bookId = req.params.id;
    const q = "UPDATE books SET `title`=?,`desc`=?,`price`=?,`cover`=? where id = ?";
    const values =[
        req.body.title,
        req.body.desc,
        req.body.price,
        req.body.cover,        
    ]

    
    db.query(q,[...values,bookId],(err,data) => {
        if (err) return res.json(err);
        return res.json(data);
    }) 

})

app.listen(8800, ()=>{
    console.log("connect to the backend successfully!")
})