const mongoose = require('mongoose');

const databaseConnection = async () =>{
  mongoose.connect("mongodb://localhost:27017/bookstore")
  .then(()=>{
  console.log("db connected successfully")
})
.catch((err)=>{
  console.log("db connection failed",err)
})
}

module.exports =databaseConnection;