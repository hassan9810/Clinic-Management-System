const express = require("express");
const controller = require("../Controller/authController");
const { validateLogin } = require("../Middlewares/validateData");
const validatorMiddleware = require("../Middlewares/errorValidation");
const { loginLimiter } = require("../Middlewares/rateLimit");
const router = express.Router();

router.route("/login").post(loginLimiter, validateLogin, validatorMiddleware, controller.login);

module.exports = router;
