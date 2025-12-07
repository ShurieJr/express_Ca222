require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 4000;

//route //endpoint
app.get("/", (req, res) => {
  res.send("welocme to express js!");
});
//parameter
app.get("/users/:id/:name", (req, res) => {
  res.send(`user id : ${req.params.id} , username: ${req.params.name}`);
});

//query string
app.get("/search", (req, res) => {
  //res.send(`user id : ${req.query.id} , username: ${req.query.name}`);
  res.send(req.query);
});
//start server
app.listen(PORT, () => {
  console.log(`server is running at port ${PORT}`);
});
