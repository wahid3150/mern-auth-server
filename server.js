const express = require("express");
const app = express();
const dotenv = require("dotenv");
const connect = require("./config/db");
const userRoute = require("./routes/userRoute");
const cookieParser = require("cookie-parser");
const cors = require("cors");

dotenv.config();
connect();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/auth", userRoute);
app.get("/", function (req, res) {
  res.send("Hey from server");
});

app.listen(3000, () => {
  console.log("server is running on port 3000");
});
