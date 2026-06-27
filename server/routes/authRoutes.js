const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

// existing routes
router.post("/register", authController.register);
router.post("/login", authController.login);

// ✅ ADD THIS (IMPORTANT)
router.get("/me", authMiddleware, (req, res) => {
  res.json({
    id: req.user.id,
    name: req.user.name,
    email: req.user.email,
  });
});

module.exports = router;