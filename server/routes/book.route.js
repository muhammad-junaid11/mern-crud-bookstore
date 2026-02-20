const express = require('express');
const { handlebookstorecontroller, handlebooklistscontroller, handlebookupdatecontroller, handlebookdeletecontroller } = require('../controller/book.controller');
const router = express.Router();

router.post("/addbook",handlebookstorecontroller);
router.get("/booklists",handlebooklistscontroller);
router.put("/updatebook/:id", handlebookupdatecontroller);
router.delete("/deletebook/:id", handlebookdeletecontroller);
module.exports=router