exports.getTasks = async (req, res, db) => {
  try {
    const userId = req.user.userId;
    const [rows] = await db.query("SELECT * FROM tasks WHERE user_id=?",
      [userId]
    );
    res.json(rows);

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to fetch tasks"
    });
  }
};

exports.createTask = async (req, res, db) => {
  try {
    const { title } = req.body;
    const userId = req.user.userId;

    const [result] = await db.query(
      "INSERT INTO tasks (title, user_id) VALUES (?, ?)",
      [title, userId]
    );

    res.json({
      id: result.insertId,
      title,
      completed: false
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to create task"
    });
  }
};

exports.updateTask = async (req, res, db) => {
  try {
    const { id } = req.params;
    const { completed } = req.body;

    await db.query(
      "UPDATE tasks SET completed=? WHERE id=? AND user_id=?",
      [completed, id, req.user.userId]
    );

    res.json({
      message: "Task updated"
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to update task"
    });
  }
};

exports.editTask = async (req, res, db) => {
  try {
    const { id } = req.params;
    const { title } = req.body;

    await db.query(
      "UPDATE tasks SET title=? WHERE id=? AND user_id=?",
      [title, id, req.user.userId]
    );

    res.json({
      message: "Task updated"
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to edit task"
    });
  }
};

exports.deleteTask = async (req, res, db) => {
  try {
    const { id } = req.params;
    
    await db.query(
      "DELETE FROM tasks WHERE id=? AND user_id=?",
      [id, req.user.userId]
    );

    res.json({
      message: "Task deleted"
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to delete task"
    });
  }
};