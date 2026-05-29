export default function TaskItem({
  task,
  editingTaskId,
  editTitle,
  setEditTitle,
  handleEditClick,
  handleCancelEdit,
  handleSaveEdit,
  toggleTask,
  deleteTask,
}) {
  return (
    <div className={`task ${task.completed ? "completed" : ""}`}>
      {editingTaskId === task.id ? (
        <input className="edit-input"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
        />
      ) : (
        <span>{task.title}</span>
      )}

      <div>
        {editingTaskId === task.id ? (
          <>
            <button className="toggle-btn" onClick={() => handleSaveEdit(task)}>
              Save
            </button>
            <button className="cancel-btn" onClick={handleCancelEdit}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <button className="toggle-btn" onClick={() => toggleTask(task)}>
              {task.completed ? "Undo" : "Done"}
            </button>

            <button className="edit-btn" onClick={() => handleEditClick(task)}>
              Edit
            </button>

            <button className="delete-btn" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}