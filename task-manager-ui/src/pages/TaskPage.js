import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom"
import "./css/TaskPage.css";

import TaskForm from "../components/TaskForm";
import FilterBar from "../components/FilterBar";
import SearchBar from "../components/SearchBar";
import TaskList from "../components/TaskList";

export default function TaskPage() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [searchTitle, setSearchTitle] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [user, setUser] = useState("");
  const [showError, setShowError] = useState(false);
  const username = localStorage.getItem("username");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/tasks/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();

      if (res.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("username");

        navigate("/");
        return;
      }

      setTasks(data);
      setError("");
    } catch (err) {
      setError("Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/");
    }

    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title?.trim()) {
      setShowError(true);
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/tasks/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title }),
      });

      if (res.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("username");

        navigate("/");
        return;
      }

      setShowError(false);
      setTitle("");
      fetchTasks();
    } catch (err) {
      setError("Failed to add task");
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async (id) => {
    try {
      setLoading(true);
      const res = await fetch(`http://localhost:5000/tasks/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("username");

        navigate("/");
        return;
      }

      fetchTasks();
    } catch (err) {
      setError("Failed to delete task");
    } finally {
      setLoading(false);
    }
  };

  const toggleTask = async (task) => {
    try {
      setLoading(true);
      const res = await fetch(`http://localhost:5000/tasks/${task.id}/completed`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          completed: task.completed ? 0 : 1,
        }),
      });

      if (res.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("username");

        navigate("/");
        return;
      }

      fetchTasks();
    } catch (err) {
      setError("Failed to update task");
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (task) => {
    setEditingTaskId(task.id);
    setEditTitle(task.title);
  };

  const handleCancelEdit = () => {
    setEditingTaskId(null);
    setEditTitle("");
  };

  const handleSaveEdit = async (task) => {
    if (!editTitle.trim()) return;

    try {
      setLoading(true);
      const res = await fetch(`http://localhost:5000/tasks/${task.id}/title`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: editTitle,
        }),
      });

      if (res.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("username");

        navigate("/");
        return;
      }
    
      fetchTasks();
      setEditingTaskId(null);
      setEditTitle("");
    } catch (err) {
      setError("Failed to update task");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  const filteredTasks =
    filter === "active"
      ? tasks.filter((task) => !task.completed)
      : filter === "completed"
        ? tasks.filter((task) => task.completed)
        : tasks;

  const displayedTasks = searchTitle
    ? filteredTasks.filter((task) =>
      task.title.toLowerCase().includes(searchTitle.toLowerCase())
    )
    : filteredTasks;

  return (
    <div className="container">
      <div className="username-logout">
        <span style={{ color: "white" }}>{username}</span>
        <button onClick={handleLogout} >
          Logout
        </button>
      </div>
      <h1>Task Manager</h1>

      <TaskForm title={title} setTitle={setTitle} addTask={addTask} showError={showError} />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div className="top-bar">
        <FilterBar setFilter={setFilter} filter={filter} />
        <SearchBar searchTitle={searchTitle} setSearchTitle={setSearchTitle} />
      </div>
      {
        displayedTasks.length === 0 ? (
          <div>
            <p>No tasks avaiable</p>
          </div>
        ) : (
          <TaskList
            displayedTasks={displayedTasks}
            editingTaskId={editingTaskId}
            editTitle={editTitle}
            setEditTitle={setEditTitle}
            handleEditClick={handleEditClick}
            handleCancelEdit={handleCancelEdit}
            handleSaveEdit={handleSaveEdit}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
          />
        )
      }
    </div>
  );

}