const express = require("express");

const app = express();

//GET
app.get("/", (req, res) => {
  res.send("Hello from express server");
});

 
app.get("/about", (req, res)=>{
  res.send("Hello from about us page");
})

app.get("/home", (req, res)=>{
  res.send("Hello from home page");
})
app.listen(3000, () => {
  console.log("server is running port number on 3000");
});
