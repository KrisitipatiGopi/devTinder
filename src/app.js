const express = require("express");
const app = express();


app.use("/test",(req,res) => {
    res.send("Welcome test Gopi")
})


app.use("/",(req,res) => {
    res.send("Welcome Gopi")
})


app.listen(3000,()=>{
    console.log("server started");
});

