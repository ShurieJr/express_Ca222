const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("welcome to users dashboard");
});

router.post("/", (req, res) => {
  res.send("saving users info");
});

module.exports = router;

//TODO:    USERS
