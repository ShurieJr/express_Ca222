const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.get("/status", (req, res) => {
  res.sendStatus(401);
});

app.get("/download", (req, res) => {
  res.download("ch1.pdf");
});

app.get("/view", (req, res) => {
  const filePath = path.join(__dirname, "", "ch1.pdf");
  res.sendFile(filePath, (err) => {
    console.log("Cannot view file...");
  });
});

//
app.get("/student", (req, res) => {
  res.json({
    id: "122",
    name: "mohamed abdullahi",
  });
});

app.get("/just", (req, res) => {
  res.redirect("https://www.just.edu.so");
});

//exams
app
  .route("/exams")
  .get((req, res) => console.log("reading exams information"))
  .post((req, res) => console.log("saving exams info"))
  .delete((req, res) => console.log("Delete exams info"));

//start server
app.listen(PORT, () => {
  console.log("server is running");
});
