import TaskItem from "./TaskItem";

export default function TaskList({
  displayedTasks,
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
    <div>
      {displayedTasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          editingTaskId={editingTaskId}
          editTitle={editTitle}
          setEditTitle={setEditTitle}
          handleEditClick={handleEditClick}
          handleCancelEdit={handleCancelEdit}
          handleSaveEdit={handleSaveEdit}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      ))}
    </div>
  );
}