const express = require("express");
const {
  registerController,
  loginController,
  getMeController,
  logoutController,
} = require("../controllers/auth.controller");
const authUser = require("../middlewares/auth.middleware");

const router = express.Router();

/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */
router.post("/register", registerController);

/**
 * @route POST /api/auth/login
 * @desc Login a user
 * @access Public
 */
router.post("/login", loginController);

/**
 * @route GET /api/auth/me
 * @desc Get current user data
 * @access Private
 */
router.get("/get-me", authUser, getMeController);

/**
 * @route POST /api/auth/logout
 * @desc Logout a user
 * @access Private
 */
router.post("/logout", authUser, logoutController);

module.exports = router;
