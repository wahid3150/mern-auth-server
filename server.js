const express = require("express");
const app = express();
const dotenv = require("dotenv");
const connect = require("./config/db");

dotenv.config();
connect();

app.get("/", function (req, res) {
  res.send("Hey from server");
});

app.listen(3000, () => {
  console.log("server is running on port 3000");
});
