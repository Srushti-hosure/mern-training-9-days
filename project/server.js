const cors = require("cors")
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config()
const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();
app.use(cors())
const port = process.env.port

app.use(express.json());

const { createacc, loginacc } = require("./controllers/user");

app.post("/signin", createacc);
app.post("/login", loginacc);

const{createnotebook,getallnotes,updatenotebook,deletenotebook}=require("./controllers/notebook");
const { config } = require("dotenv");

app.post("/create",createnotebook)
app.get("/getall",getallnotes)
app.put("/update/:id",updatenotebook)
app.delete("/notes/delete/:id",deletenotebook)

const{createCart,getallcartitems,clearCart,deleteCard}=require("./controllers/card")
app.post("/cardcreate",createCart)
app.get("/getcard",getallcartitems)
app.delete("/clearall",clearCart)
app.delete("/cart/delete/:id",deleteCard)
mongoose
  .connect(process.env.mongodb_uri)
  .then(() => {
    console.log("MongoDB is connected😊");

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch((e) => {
    console.log("Something went wrong:😒", e.message);
  });