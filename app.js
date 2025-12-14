require("dotenv").config();
const express = require("express");
const app = express();
const logger = require("morgan");
const helmet = require("helmet");
const PORT = process.env.PORT || 4000;

//built in middlwares
app.use(express.json());
app.use(express.urlencoded());
app.use(express.static("public"));
//custom middleware
app.use(function authenticate(req, res, next) {
  if (req.headers.authorization === "1234") {
    console.log("authorized....");
    next();
  } else {
    res.status(401).send("unauthorized!");
  }
});
//custom logger
// app.use(function logger(req, res, next) {
//   console.log(`incoming ${req.method} ${req.url} at ${Date().toString()}`);
//   next();
// });
app.use(logger("dev"));
app.use(helmet());

//route //endpoint
app.get("/", (req, res) => {
  res.send(req.body);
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

// 404
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: "Not found" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res
    .status(err.statusCode || 500)
    .json({ success: false, message: err.message || "Server Error" });
});

//?start server
app.listen(PORT, () => {
  console.log(`server is running at port ${PORT}`);
});
