const express = require ("express");
const databaseConnection = require ("./database");
const bookrouter = require ('./routes/book.route')
const cors = require ('cors')

databaseConnection();

const app= express();
app.use(express.json());
app.use(cors());
app.get('/',(req,res)=>{
  res.send("hello world");
})

app.use('/book',bookrouter)

app.listen(8000,()=>{
  console.log(" portlistening on 8000");
})