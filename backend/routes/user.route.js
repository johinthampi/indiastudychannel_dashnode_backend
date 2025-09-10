const { createUser, login, logout} = require("../controller/user.controller");

const express = require("express");
const router = express.Router();

router.post("/create", createUser);
router.post("/login", login);
router.post("/logout", logout);

module.exports = router;
