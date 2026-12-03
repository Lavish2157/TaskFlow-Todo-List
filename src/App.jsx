
import { useState } from "react";

function App() {

  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("All");

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  // Add New Task
  function addTask() {

    if (input.trim() === "") {
      alert("Please enter a task!");
      return;
    }

    const newTask = {
      id: Date.now(),
      text: input.trim(),
      completed: false
    };

    setTasks([...tasks, newTask]);
    setInput("");
  }

  // Complete or Uncomplete Task
  function toggleTask(id) {

    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );

  }

  // Delete Task
  function deleteTask(id) {

    setTasks(tasks.filter((task) => task.id !== id));

  }

  // Start Editing
  function startEdit(task) {

    setEditId(task.id);
    setEditText(task.text);

  }

  // Update Task
  function updateTask() {

    if (editText.trim() === "") {
      alert("Task cannot be empty!");
      return;
    }

    setTasks(
      tasks.map((task) =>
        task.id === editId
          ? { ...task, text: editText.trim() }
          : task
      )
    );

    setEditId(null);
    setEditText("");

  }

  // Cancel Editing
  function cancelEdit() {

    setEditId(null);
    setEditText("");

  }

  // Filter Tasks
  const filteredTasks = tasks.filter((task) => {

    if (filter === "Completed") {
      return task.completed;
    }

    if (filter === "Pending") {
      return !task.completed;
    }

    return true;

  });

  return (

    <div className="app">

      <div className="todo-container">

        {/* Header */}

        <header className="header">

          <div>
            <h1>TaskFlow<span>.</span></h1>
            <p>Organize your day, achieve your goals.</p>
          </div>

          <div className="date">
            ✨ Stay Productive
          </div>

        </header>


        {/* Welcome Section */}

        <div className="welcome">
          <h2>Good Morning! 👋</h2>
          <p>Let's make today productive.</p>
        </div>


        {/* Statistics */}

        <div className="stats">

          <div className="stat-card">
            <h3>{tasks.length}</h3>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card">
            <h3>{tasks.filter((task) => task.completed).length}</h3>
            <p>Completed</p>
          </div>

          <div className="stat-card">
            <h3>{tasks.filter((task) => !task.completed).length}</h3>
            <p>Pending</p>
          </div>

        </div>


        {/* Task Section */}

        <div className="task-section">

          <h2>My Tasks</h2>

          {/* Add Task Input */}

          <div className="task-input">

            <input
              type="text"
              placeholder="What do you need to do?"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") addTask();
              }}
            />

            <button onClick={addTask}>
              Add Task +
            </button>

          </div>


          {/* Filter Buttons */}

          <div className="filter-buttons">

            <button
              className={filter === "All" ? "active-filter" : ""}
              onClick={() => setFilter("All")}
            >
              All
            </button>

            <button
              className={filter === "Pending" ? "active-filter" : ""}
              onClick={() => setFilter("Pending")}
            >
              Pending
            </button>

            <button
              className={filter === "Completed" ? "active-filter" : ""}
              onClick={() => setFilter("Completed")}
            >
              Completed
            </button>

          </div>


          {/* Task List */}

          <div className="task-list">

            {filteredTasks.length === 0 ? (

              <p className="empty-message">
                No tasks found. Add a new task! ✨
              </p>

            ) : (

              filteredTasks.map((task) => (

                <div key={task.id} className="task-item">

                  {editId === task.id ? (

                    <div className="edit-area">

                      <input
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                      />

                      <button
                        className="update-btn"
                        onClick={updateTask}
                      >
                        Save
                      </button>

                      <button
                        className="cancel-btn"
                        onClick={cancelEdit}
                      >
                        Cancel
                      </button>

                    </div>

                  ) : (

                    <>

                      <div className="task-content">

                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => toggleTask(task.id)}
                        />

                        <span className={task.completed ? "completed" : ""}>
                          {task.text}
                        </span>

                      </div>

                      <div className="task-actions">

                        <button
                          className="edit-btn"
                          onClick={() => startEdit(task)}
                        >
                          ✏️
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => deleteTask(task.id)}
                        >
                          🗑️
                        </button>

                      </div>

                    </>

                  )}

                </div>

              ))

            )}

          </div>

        </div>


        {/* Footer */}

        <footer>
          Made with ❤️ using React
        </footer>

      </div>

    </div>

  );

}

export default App;