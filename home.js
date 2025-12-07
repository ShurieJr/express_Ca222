const express = require("express");
const app = express();
const PORT = 3000;
const userRouter = require("./routes/users");
const examsRouter = require("./routes/exams");

app.use("/api/users", userRouter);
app.use("/api/exams", examsRouter);

//
app.get("/", (req, res) => {
  res.send("application home page");
});

//start server
app.listen(PORT, () => {
  console.log("server is running");
});
