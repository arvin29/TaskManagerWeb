export default function TaskForm({ title, setTitle, addTask, showError }) {
  return (
    <div className="input-group">
      <input 
        className={`${showError ? "input-task-empty" : ""}`}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter tasks"
      />
      <button className="add-btn" onClick={addTask}>
        Add
      </button>
    </div>
  );
}