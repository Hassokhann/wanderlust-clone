const express = require("express");
const router = express.Router();
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware");

const userController = require("../controllers/user");

// Signup Routes
router
  .route("/signup")
  // Show Signup Form
  .get(userController.renderSignupForm)
  // Handle Signup
  .post(userController.signup);

// Login Routes
router
  .route("/login")
  // Show Login Form
  .get(userController.renderLoginForm)
  // Handle Login
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userController.login,
  );

// Logout Route
router.get("/logout", userController.logout);

module.exports = router;
