const express = require("express");
const router = express.Router();

const {
  getTasks,
  createTask,
  updateTask,
  editTask,
  deleteTask
} = require("../controllers/taskController");

const { requireAuth } = require("../middleware/authMiddleware");

module.exports = (db) => {

  router.get("/", requireAuth, (req, res) => getTasks(req, res, db));
  router.post("/", requireAuth, (req, res) => createTask(req, res, db));
  router.put("/:id/completed", requireAuth, (req, res) => updateTask(req, res, db));
  router.delete("/:id", requireAuth, (req, res) => deleteTask(req, res, db));
  router.put("/:id/title", requireAuth, (req, res) => editTask(req, res, db));

  return router;
};