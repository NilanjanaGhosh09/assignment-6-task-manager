
import React, { useState, useEffect } from "react";
import {
  Routes, Route, Link, NavLink, Navigate,
  useNavigate, useParams
} from "react-router-dom";

const initialTasks = [
  {
    id: 1,
    title: "Complete Assignment 6",
    description: "Complete the React Task Manager project.",
    category: "Academic",
    priority: "High",
    status: "Pending",
    date: "2026-08-28",
    createdAt: new Date().toLocaleString()
  }
];

function App() {
  const [loggedIn, setLoggedIn] = useState(
    sessionStorage.getItem("assignment6-login") === "true"
  );

  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("assignment6-tasks")) || initialTasks;
    } catch {
      return initialTasks;
    }
  });

  useEffect(() => {
    localStorage.setItem("assignment6-tasks", JSON.stringify(tasks));
  }, [tasks]);

  function login() {
    sessionStorage.setItem("assignment6-login", "true");
    setLoggedIn(true);
  }

  function logout() {
    sessionStorage.removeItem("assignment6-login");
    setLoggedIn(false);
    window.location.replace("#/login");
  }

  function addTask(task) {
    setTasks(prev => [
      ...prev,
      { ...task, id: Date.now(), createdAt: new Date().toLocaleString() }
    ]);
  }

  function updateTask(id, data) {
    setTasks(prev =>
      prev.map(t => t.id === Number(id) ? { ...t, ...data } : t)
    );
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== Number(id)));
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={loggedIn ? <Navigate to="/" replace /> : <Login onLogin={login} />}
      />
      <Route
        path="/*"
        element={
          loggedIn
            ? <TaskManager tasks={tasks} addTask={addTask}
                updateTask={updateTask} deleteTask={deleteTask}
                onLogout={logout} />
            : <Navigate to="/login" replace />
        }
      />
    </Routes>
  );
}

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();

    if (username.trim() === "admin" && password === "Admin@123") {
      setError("");
      onLogin();
    } else {
      setError("Incorrect username or password!");
    }
  }

  return (
    <div style={styles.loginPage}>
      <form onSubmit={submit} style={styles.loginBox}>
        <h1>📋 Task Manager</h1>
        <h2>Welcome Back!</h2>
        <p>Login to manage your tasks.</p>

        <label>Username</label>
        <input
          style={styles.input}
          value={username}
          onChange={e => setUsername(e.target.value)}
          placeholder="Enter username"
          required
        />

        <label>Password</label>
        <input
          style={styles.input}
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Enter password"
          required
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button style={styles.button}>Login</button>
      </form>
    </div>
  );
}

function TaskManager({ tasks, addTask, updateTask, deleteTask, onLogout }) {
  return (
    <div style={styles.app}>
      <aside style={styles.sidebar}>
        <h2>📋 Task Manager</h2>
        <NavLink style={styles.nav} to="/" end>Dashboard</NavLink>
        <NavLink style={styles.nav} to="/tasks">All Tasks</NavLink>
        <NavLink style={styles.nav} to="/add">Add Task</NavLink>
        <NavLink style={styles.nav} to="/completed">Completed Tasks</NavLink>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <strong>My Workspace</strong>
          <button style={styles.logout} onClick={onLogout}>Logout</button>
        </header>

        <Routes>
          <Route path="/" element={<Dashboard tasks={tasks} />} />
          <Route path="/tasks" element={
            <TaskList tasks={tasks} updateTask={updateTask} deleteTask={deleteTask} />
          } />
          <Route path="/add" element={<TaskForm onSave={addTask} />} />
          <Route path="/edit/:id" element={
            <TaskForm tasks={tasks} onSave={updateTask} />
          } />
          <Route path="/task/:id" element={
            <TaskDetails tasks={tasks} updateTask={updateTask} deleteTask={deleteTask} />
          } />
          <Route path="/completed" element={<Completed tasks={tasks} />} />
          <Route path="*" element={<h2>Page not found</h2>} />
        </Routes>
      </main>
    </div>
  );
}

function Dashboard({ tasks }) {
  const completed = tasks.filter(t => t.status === "Closed").length;

  return (
    <section>
      <h1>Dashboard</h1>
      <p>Welcome to your Task Manager!</p>
      <div style={styles.stats}>
        <div style={styles.card}><h3>Total Tasks</h3><h2>{tasks.length}</h2></div>
        <div style={styles.card}><h3>Pending Tasks</h3><h2>{tasks.length - completed}</h2></div>
        <div style={styles.card}><h3>Completed</h3><h2>{completed}</h2></div>
      </div>
      <Link to="/add">＋ Create New Task</Link>
      <h2>Recent Tasks</h2>
      {tasks.slice(-5).reverse().map(t => <TaskCard key={t.id} task={t} />)}
    </section>
  );
}

function TaskList({ tasks, updateTask, deleteTask }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filtered = tasks.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase()) &&
    (status === "All" || t.status === status)
  );

  return (
    <section>
      <h1>All Tasks</h1>
      <input style={styles.input} placeholder="Search tasks"
        value={search} onChange={e => setSearch(e.target.value)} />
      <select style={styles.input} value={status}
        onChange={e => setStatus(e.target.value)}>
        <option>All</option><option>Raised</option>
        <option>Pending</option><option>Closed</option>
      </select>
      <Link to="/add">＋ Add Task</Link>
      {filtered.map(t => (
        <TaskCard key={t.id} task={t}
          updateTask={updateTask} deleteTask={deleteTask} />
      ))}
      {filtered.length === 0 && <p>No tasks found.</p>}
    </section>
  );
}

function TaskCard({ task, updateTask, deleteTask }) {
  return (
    <div style={styles.card}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p>Category: {task.category} | Priority: {task.priority}</p>
      <p>Status: {task.status} | Due: {task.date}</p>
      <Link to={`/task/${task.id}`}>View Details</Link>{" "}
      {updateTask && <button onClick={() => updateTask(task.id, { status: "Closed" })}>Complete</button>}{" "}
      {deleteTask && <button onClick={() => {
        if (window.confirm("Delete this task?")) deleteTask(task.id);
      }}>Delete</button>}
    </div>
  );
}

function TaskForm({ tasks, onSave }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const old = tasks?.find(t => t.id === Number(id));

  const [form, setForm] = useState({
    title: old?.title || "",
    description: old?.description || "",
    category: old?.category || "Academic",
    priority: old?.priority || "Medium",
    status: old?.status || "Raised",
    date: old?.date || "2026-08-28"
  });

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function submit(e) {
    e.preventDefault();
    if (id) onSave(id, form);
    else onSave(form);
    navigate("/tasks");
  }

  return (
    <section>
      <h1>{id ? "Edit Task" : "Add New Task"}</h1>
      <form onSubmit={submit} style={styles.form}>
        <label>Task Title</label>
        <input style={styles.input} name="title" value={form.title}
          onChange={change} required />

        <label>Description</label>
        <textarea style={styles.input} name="description"
          value={form.description} onChange={change} />

        <label>Category</label>
        <select style={styles.input} name="category"
          value={form.category} onChange={change}>
          <option>Academic</option><option>Personal</option>
        </select>

        <label>Priority</label>
        <select style={styles.input} name="priority"
          value={form.priority} onChange={change}>
          <option>High</option><option>Medium</option><option>Low</option>
        </select>

        <label>Status</label>
        <select style={styles.input} name="status"
          value={form.status} onChange={change}>
          <option>Raised</option><option>Pending</option><option>Closed</option>
        </select>

        <label>Due Date</label>
        <input style={styles.input} type="date" name="date"
          value={form.date} onChange={change} />

        <button style={styles.button}>Save Task</button>
      </form>
    </section>
  );
}

function TaskDetails({ tasks, updateTask, deleteTask }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = tasks.find(t => t.id === Number(id));

  if (!task) return <h2>Task not found</h2>;

  return (
    <section>
      <h1>{task.title}</h1>
      <div style={styles.card}>
        <p>Description: {task.description}</p>
        <p>Category: {task.category}</p>
        <p>Priority: {task.priority}</p>
        <p>Status: {task.status}</p>
        <p>Raised Date: {task.createdAt}</p>
        <p>Due Date: {task.date}</p>
      </div>
      <Link to={`/edit/${task.id}`}>Edit Task</Link>{" "}
      <button onClick={() => {
        updateTask(task.id, { status: "Closed" });
        navigate("/tasks");
      }}>Complete</button>{" "}
      <button onClick={() => {
        if (window.confirm("Delete this task?")) {
          deleteTask(task.id);
          navigate("/tasks");
        }
      }}>Delete</button>
    </section>
  );
}

function Completed({ tasks }) {
  const completed = tasks.filter(t => t.status === "Closed");

  return (
    <section>
      <h1>Completed Tasks</h1>
      {completed.map(t => <TaskCard key={t.id} task={t} />)}
      {completed.length === 0 && <p>No completed tasks yet.</p>}
    </section>
  );
}

const styles = {
  loginPage: {
    minHeight: "100vh", display: "flex", justifyContent: "center",
    alignItems: "center", background: "#eef0f8", padding: "20px"
  },
  loginBox: {
    background: "white", padding: "30px", borderRadius: "15px",
    width: "100%", maxWidth: "380px", boxSizing: "border-box",
    display: "flex", flexDirection: "column", gap: "12px",
    boxShadow: "0 5px 25px #0002"
  },
  input: {
    padding: "12px", border: "1px solid #ccc",
    borderRadius: "7px", width: "100%", boxSizing: "border-box",
    margin: "6px 0"
  },
  button: {
    padding: "12px", background: "#635bdb", color: "white",
    border: "none", borderRadius: "7px", cursor: "pointer"
  },
  logout: {
    padding: "10px 16px", background: "#635bdb",
    color: "white", border: "none", borderRadius: "7px"
  },
  app: { display: "flex", minHeight: "100vh", background: "#f5f6fa" },
  sidebar: {
    width: "210px", padding: "20px", background: "#24243e",
    color: "white", display: "flex", flexDirection: "column", gap: "20px"
  },
  nav: { color: "white", textDecoration: "none", padding: "10px" },
  main: { flex: 1, padding: "20px", minWidth: 0 },
  header: {
    display: "flex", justifyContent: "space-between",
    alignItems: "center", marginBottom: "30px", gap: "10px"
  },
  stats: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))",
    gap: "12px"
  },
  card: {
    background: "white", padding: "18px", borderRadius: "10px",
    margin: "15px 0", boxShadow: "0 2px 8px #0001"
  },
  form: { display: "flex", flexDirection: "column", gap: "8px" }
};

export default App;
