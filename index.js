const express = require("express");
const app = express();
const PORT = 3000;

//endpoints
app.get("/", (req, res) => {
  res.send("<h1 style='color:blue'>Welcome to EXPRESS! </h1>");
});
app.get("/users/:id", (req, res) => {
  res.send(`user id: ${req.params.id}`);
});

app.get("/users", (req, res) => {
  res.send(req.query);
});

//next()
app.get(
  "/login",
  (req, res, next) => {
    console.log("authenticating....");
    next();
  },
  (req, res) => {
    res.send("Welcome to student dashboard!");
  }
);
//array of callback functions
const f1 = (req, res, next) => {
  console.log("function 1 is executing...");
  next();
};
const f2 = (req, res, next) => {
  console.log("function 2 is executing...");
  next();
};
const f3 = (req, res) => {
  res.send("welcome to JUST system!");
};
app.get("/test", [f1, f2, f3]);

//start server
app.listen(PORT, () => {
  console.log("server is running");
});
