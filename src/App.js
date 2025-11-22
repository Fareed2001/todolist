import { useState } from "react";
let count = 0;

const initialTasks = [
  { id: count++, text: "Go to Gym" },
  { id: count++, text: "Learn React" },
  { id: count++, text: "Book Reading" },
];

export default function App() {
  const [tasks, setTasks] = useState([...initialTasks]);
  const [mode, setMode] = useState("light");
  const [editTask, setEditTask] = useState(null); // state for edit modal

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function addTask(taskText) {
    if (taskText.trim() === "") return;
    setTasks([...tasks, { id: count++, text: taskText }]);
  }

  function handleEdit(id) {
    const taskToEdit = tasks.find((task) => task.id === id);
    setEditTask(taskToEdit);
  }

  function handleUpdate(id, newText) {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, text: newText } : task))
    );
    setEditTask(null); // close modal
  }

  return (
    <div className={mode === "light" ? "" : "dark-theme"}>
      <TodoList
        mode={mode}
        setMode={setMode}
        tasks={tasks}
        onDelete={deleteTask}
        onEdit={handleEdit}
      />
      <AddTask onAdd={addTask} />
      {editTask && (
        <EditTask
          task={editTask}
          onUpdate={handleUpdate}
          onClose={() => setEditTask(null)}
        />
      )}
    </div>
  );
}

function TodoList({ mode, setMode, tasks, onDelete, onEdit }) {
  function handleMode() {
    const newMode = mode === "light" ? "dark" : "light";
    setMode(newMode);
    document.body.style.backgroundImage =
      newMode === "dark"
        ? "url('./dark-updated-public.jpg')"
        : "url('backgroungImageLight.jpg')";
  }

  return (
    <div>
      <div className="headings">
        <div className="main-heading">
          <p className="heading-text">Tasks</p>
          <button className="mode" onClick={handleMode}>
            <i
              style={
                mode === "light" ? { color: "#333333" } : { color: "#ffffff" }
              }
              className={
                mode === "light" ? "fa-solid fa-moon" : "fa-solid fa-sun"
              }
            ></i>
          </button>
        </div>
      </div>
      {tasks.map((task) => (
        <TodoItems
          task={task}
          key={task.id}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

function TodoItems({ task, onDelete, onEdit }) {
  return (
    <div className="container">
      <div className="task-details">
        <span className="task-text">{task.text}</span>
      </div>
      <div className="div-btn">
        <button className="edit-btn" onClick={() => onEdit(task.id)}>
          <i className="fa-solid fa-pencil"></i>
        </button>
        <button className="delete-btn" onClick={() => onDelete(task.id)}>
          <i className="fa-solid fa-trash-can"></i>
        </button>
      </div>
    </div>
  );
}

function AddTask({ onAdd }) {
  const [showModal, setShowModal] = useState(false);
  const [newTaskText, setNewTaskText] = useState("");

  function handleAdd() {
    if (newTaskText.trim() !== "") {
      onAdd(newTaskText.trim());
      setNewTaskText("");
      setShowModal(false);
    }
  }

  return (
    <div>
      <button className="add-task" onClick={() => setShowModal(true)}>
        <i className="fa-solid fa-plus"></i>
      </button>
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Add New Task</h2>
            <input
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              placeholder="Enter task..."
            />
            <div className="modal-buttons">
              <button onClick={handleAdd}>Add</button>
              <button onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function EditTask({ task, onUpdate, onClose }) {
  const [inputValue, setInputValue] = useState(task.text);

  function handleSave() {
    if (inputValue.trim() !== "") {
      onUpdate(task.id, inputValue.trim());
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Edit Task</h2>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <div className="modal-buttons">
          <button onClick={handleSave}>Save</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
