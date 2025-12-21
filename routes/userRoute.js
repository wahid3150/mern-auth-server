const express = require("express");
const {
  registerUser,
  loginUser,
  logoutUser,
  profile,
} = require("../controllers/userController");
const { authMiddleware } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.get("/me", authMiddleware, profile);
module.exports = router;
