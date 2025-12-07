const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("welcome to users exam dashboard");
});

router.post("/", (req, res) => {
  res.send("saving exams info");
});

router.delete("/", (req, res) => {
  res.send("deleted exams info");
});

module.exports = router;
