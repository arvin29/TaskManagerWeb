const express = require("express");
const router = express.Router();

const {

  createUser,
  loginUser

} = require("../controllers/authController");

module.exports = (db) => {

  router.post("/register", (req, res) => createUser(req, res, db));
  router.post("/login", (req, res) => loginUser(req, res, db));

  return router;
};