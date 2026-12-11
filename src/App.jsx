
import React, { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Link,
  NavLink,
  Navigate,
  useNavigate,
  useParams
} from "react-router-dom";

// =====================================
// ASSIGNMENT 7: DEMO LOGIN CREDENTIALS
// =====================================

const USERNAME = "admin";
const PASSWORD = "Admin@123";

// =====================================
// INITIAL TASK DATA
// =====================================

const initialTasks = [
  {
    id: 1,
    title: "Complete Assignment 6",
    description: "Build the React Task Manager.",
    category: "Academic",
    priority: "High",
    status: "Pending",
    dueDate: "2026-08-28",
    createdAt: new Date().toLocaleString()
  }
];

// =====================================
// MAIN APPLICATION
// =====================================

export default function App() {

  // Restore an existing login after refreshing
  const [token, setToken] = useState(
    () =>
      localStorage.getItem("assignment7-token") ||
      sessionStorage.getItem("assignment7-token") ||
      ""
  );

  const [username, setUsername] = useState(
    () =>
      localStorage.getItem("assignment7-user") ||
      sessionStorage.getItem("assignment7-user") ||
      ""
  );

  // Login form states
  const [loginUsername, setLoginUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");

  // Password strength calculation
  const passwordStrength = (() => {
    if (!password) return "Not entered";

    let score = 0;

    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 1) return "Weak";
    if (score <= 3) return "Medium";
    return "Strong";
  })();

  // =====================================
  // LOGIN FUNCTION
  // =====================================

  
function handleLogin(event) {
  event.preventDefault();
  setError("");

  if (!loginUsername.trim()) {
    setError("Username is required.");
    return;
  }

  if (!password.trim()) {
    setError("Password is required.");
    return;
  }

  if (
    loginUsername.trim() !== USERNAME ||
    password !== PASSWORD
  ) {
    setError("Incorrect username or password.");
    return;
  }

  const simulatedToken = "jwt-demo-" + Date.now();

  localStorage.removeItem("assignment7-token");
  localStorage.removeItem("assignment7-user");
  sessionStorage.removeItem("assignment7-token");
  sessionStorage.removeItem("assignment7-user");

  const storage = remember ? localStorage : sessionStorage;

  storage.setItem("assignment7-token", simulatedToken);
  storage.setItem("assignment7-user", loginUsername.trim());

  setToken(simulatedToken);
  setUsername(loginUsername.trim());
  setLoginUsername("");
  setPassword("");
  setError("");
}


    // Simulated JWT token
    const simulatedToken = "jwt-demo-" + Date.now();

    // Clear previous login information
    localStorage.removeItem("assignment7-token");
    localStorage.removeItem("assignment7-user");
    sessionStorage.removeItem("assignment7-token");
    sessionStorage.removeItem("assignment7-user");

    // Remember Me controls where login is saved
    const storage = remember
      ? localStorage
      : sessionStorage;

    storage.setItem("assignment7-token", simulatedToken);
    storage.setItem("assignment7-user", loginUsername.trim());

    setToken(simulatedToken);
    setUsername(loginUsername.trim());

    setLoginUsername("");
    setPassword("");
    setError("");
  }

  // =====================================
  // LOGOUT FUNCTION
  // =====================================

  function handleLogout() {
    localStorage.removeItem("assignment7-token");
    localStorage.removeItem("assignment7-user");

    sessionStorage.removeItem("assignment7-token");
    sessionStorage.removeItem("assignment7-user");

    setToken("");
    setUsername("");
    setLoginUsername("");
    setPassword("");
    setError("");
  }

  // =====================================
  // PROTECTED ROUTES
  // =====================================

  return (
    <Routes>

      <Route
        path="/login"
        element={
          token
            ? <Navigate to="/" replace />
            : (
              <Login
                username={loginUsername}
                setUsername={setLoginUsername}
                password={password}
                setPassword={setPassword}
                remember={remember}
                setRemember={setRemember}
                error={error}
                passwordStrength={passwordStrength}
                onLogin={handleLogin}
              />
            )
        }
      />

      <Route
        path="/*"
        element={
          token
            ? (
              <TaskManager
                username={username}
                onLogout={handleLogout}
              />
            )
            : <Navigate to="/login" replace />
        }
      />

    </Routes>
  );
}

// =====================================
// ASSIGNMENT 7: LOGIN PAGE
// =====================================

function Login({
  username,
  setUsername,
  password,
  setPassword,
  remember,
  setRemember,
  error,
  passwordStrength,
  onLogin
}) {

  return (
    <div style={styles.loginPage}>

      <form
        onSubmit={onLogin}
        style={styles.loginBox}
      >

        <h1 style={{ textAlign: "center" }}>
          📋 Task Manager
        </h1>

        <h2 style={{ textAlign: "center" }}>
          Welcome Back!
        </h2>

        <p style={{
          textAlign: "center",
          color: "#777"
        }}>
          Login to manage your tasks
        </p>

        <label>Username</label>

        <input
          style={styles.input}
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          autoComplete="username"
        />

        <label>Password</label>

        <input
          style={styles.input}
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          autoComplete="current-password"
        />

        <p style={{
          margin: "5px 0",
          color:
            passwordStrength === "Weak"
              ? "#dc2626"
              : passwordStrength === "Strong"
              ? "#15803d"
              : "#555"
        }}>
          Password Strength:{" "}
          <strong>{passwordStrength}</strong>
        </p>

        <label style={{
          display: "flex",
          alignItems: "center",
          gap: "8px"
        }}>
          <input
            type="checkbox"
            checked={remember}
            onChange={e => setRemember(e.target.checked)}
          />
          Remember Me
        </label>

        {error && (
          <p style={{
            color: "red",
            background: "#fee2e2",
            padding: "10px",
            borderRadius: "7px"
          }}>
            {error}
          </p>
        )}

        <button
          type="submit"
          style={styles.button}
        >
          Login
        </button>

        <div style={styles.credentials}>
          <strong>Demo Login Credentials</strong>

          <p>Username: admin</p>
          <p>Password: Admin@123</p>
        </div>

        <p style={{
          textAlign: "center",
          fontSize: "12px",
          color: "#777"
        }}>
          Assignment 7 - Authentication System
        </p>

      </form>
    </div>
  );
}

// =====================================
// ASSIGNMENT 6: TASK MANAGER
// =====================================

function TaskManager({ username, onLogout }) {

  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("assignment6-tasks");

      return saved
        ? JSON.parse(saved)
        : initialTasks;

    } catch {
      return initialTasks;
    }
  });

  // Save tasks automatically
  useEffect(() => {
    localStorage.setItem(
      "assignment6-tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  // Add task
  function addTask(task) {
    setTasks(previous => [
      ...previous,
      {
        ...task,
        id: Date.now(),
        createdAt: new Date().toLocaleString()
      }
    ]);
  }

  // Update task
  function updateTask(id, updatedData) {
    setTasks(previous =>
      previous.map(task =>
        task.id === Number(id)
          ? { ...task, ...updatedData }
          : task
      )
    );
  }

  // Delete task
  function deleteTask(id) {
    setTasks(previous =>
      previous.filter(task =>
        task.id !== Number(id)
      )
    );
  }

  return (
    <div style={styles.app}>

      <aside style={styles.sidebar}>

        <h2>📋 Task Manager</h2>

        <p style={{ color: "#aaa" }}>
          WORKSPACE
        </p>

        <NavLink to="/" end style={styles.nav}>
          Dashboard
        </NavLink>

        <NavLink to="/tasks" style={styles.nav}>
          All Tasks
        </NavLink>

        <NavLink to="/add" style={styles.nav}>
          Add Task
        </NavLink>

        <NavLink to="/completed" style={styles.nav}>
          Completed Tasks
        </NavLink>

      </aside>

      <main style={styles.main}>

        <header style={styles.header}>

          <strong>My Workspace</strong>

          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            flexWrap: "wrap"
          }}>

            <span>Welcome, {username}</span>

            <button
              style={styles.logout}
              onClick={onLogout}
            >
              Logout
            </button>

          </div>

        </header>

        <Routes>

          <Route
            path="/"
            element={<Dashboard tasks={tasks} />}
          />

          <Route
            path="/tasks"
            element={
              <TaskList
                tasks={tasks}
                updateTask={updateTask}
                deleteTask={deleteTask}
              />
            }
          />

          <Route
            path="/add"
            element={<TaskForm onSave={addTask} />}
          />

          <Route
            path="/edit/:id"
            element={
              <TaskForm
                tasks={tasks}
                onSave={updateTask}
              />
            }
          />

          <Route
            path="/task/:id"
            element={
              <TaskDetails
                tasks={tasks}
                updateTask={updateTask}
                deleteTask={deleteTask}
              />
            }
          />

          <Route
            path="/completed"
            element={<Completed tasks={tasks} />}
          />

          <Route
            path="*"
            element={<h2>Page not found</h2>}
          />

        </Routes>

      </main>
    </div>
  );
}

// =====================================
// DASHBOARD
// =====================================

function Dashboard({ tasks }) {

  const completed = tasks.filter(
    task => task.status === "Closed"
  ).length;

  const pending = tasks.length - completed;

  return (
    <section>

      <p style={styles.eyebrow}>OVERVIEW</p>

      <h1>Dashboard</h1>

      <p>Welcome to your Task Manager!</p>

      <div style={styles.stats}>

        <Stat
          title="Total Tasks"
          value={tasks.length}
        />

        <Stat
          title="Pending Tasks"
          value={pending}
        />

        <Stat
          title="Completed Tasks"
          value={completed}
        />

        <Stat
          title="High Priority"
          value={tasks.filter(
            t => t.priority === "High"
          ).length}
        />

      </div>

      <h2>Recent Tasks</h2>

      <Link to="/add" style={styles.linkButton}>
        + Create New Task
      </Link>

      {tasks.slice(-5).reverse().map(task => (
        <TaskCard
          key={task.id}
          task={task}
        />
      ))}

      {tasks.length === 0 && <Empty />}

    </section>
  );
}

// =====================================
// STATISTICS
// =====================================

function Stat({ title, value }) {

  return (
    <div style={styles.card}>

      <p>{title}</p>

      <h2>{value}</h2>

    </div>
  );
}

// =====================================
// ALL TASKS WITH FILTERS
// =====================================

function TaskList({
  tasks,
  updateTask,
  deleteTask
}) {

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [category, setCategory] = useState("All");

  const filtered = tasks.filter(task =>
    task.title.toLowerCase().includes(search.toLowerCase()) &&
    (status === "All" || task.status === status) &&
    (priority === "All" || task.priority === priority) &&
    (category === "All" || task.category === category)
  );

  return (
    <section>

      <p style={styles.eyebrow}>WORKSPACE</p>

      <h1>All Tasks</h1>

      <input
        style={styles.input}
        placeholder="Search tasks..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div style={styles.filters}>

        <select
          style={styles.input}
          value={status}
          onChange={e => setStatus(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Raised">Raised</option>
          <option value="Pending">Pending</option>
          <option value="Closed">Closed</option>
        </select>

        <select
          style={styles.input}
          value={priority}
          onChange={e => setPriority(e.target.value)}
        >
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <select
          style={styles.input}
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Academic">Academic</option>
          <option value="Personal">Personal</option>
        </select>

      </div>

      <Link to="/add" style={styles.linkButton}>
        + Add Task
      </Link>

      {filtered.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          updateTask={updateTask}
          deleteTask={deleteTask}
        />
      ))}

      {filtered.length === 0 && <Empty />}

    </section>
  );
}

// =====================================
// TASK CARD
// =====================================

function TaskCard({
  task,
  updateTask,
  deleteTask
}) {

  return (
    <div style={styles.card}>

      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <p>Category: {task.category}</p>

      <p>Priority: {task.priority}</p>

      <p>Status: {task.status}</p>

      <p>Due Date: {task.dueDate}</p>

      <Link to={`/task/${task.id}`}>
        View Details
      </Link>

      {updateTask && task.status !== "Closed" && (
        <button
          style={styles.smallButton}
          onClick={() =>
            updateTask(task.id, {
              status: "Closed"
            })
          }
        >
          Complete
        </button>
      )}

      {deleteTask && (
        <button
          style={styles.deleteButton}
          onClick={() => {
            if (window.confirm("Delete this task?")) {
              deleteTask(task.id);
            }
          }}
        >
          Delete
        </button>
      )}

    </div>
  );
}

// =====================================
// ADD AND EDIT TASK
// =====================================

function TaskForm({ tasks, onSave }) {

  const { id } = useParams();
  const navigate = useNavigate();

  const existing = tasks?.find(
    task => task.id === Number(id)
  );

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Academic",
    priority: "Medium",
    status: "Raised",
    dueDate: "2026-08-28"
  });

  useEffect(() => {

    if (existing) {
      setForm({
        title: existing.title,
        description: existing.description,
        category: existing.category,
        priority: existing.priority,
        status: existing.status,
        dueDate: existing.dueDate
      });
    }

  }, [id, existing]);

  function change(event) {
    setForm(previous => ({
      ...previous,
      [event.target.name]: event.target.value
    }));
  }

  function submit(event) {
    event.preventDefault();

    if (!form.title.trim()) {
      return;
    }

    if (id) {
      onSave(id, form);
    } else {
      onSave(form);
    }

    navigate("/tasks");
  }

  return (
    <section>

      <p style={styles.eyebrow}>TASK MANAGEMENT</p>

      <h1>{id ? "Edit Task" : "Add New Task"}</h1>

      <form onSubmit={submit} style={styles.form}>

        <label>Task Title</label>

        <input
          style={styles.input}
          name="title"
          value={form.title}
          onChange={change}
          placeholder="Enter task title"
          required
        />

        <label>Task Description</label>

        <textarea
          style={styles.input}
          name="description"
          value={form.description}
          onChange={change}
          placeholder="Enter task description"
        />

        <label>Category</label>

        <select
          style={styles.input}
          name="category"
          value={form.category}
          onChange={change}
        >
          <option>Academic</option>
          <option>Personal</option>
        </select>

        <label>Priority</label>

        <select
          style={styles.input}
          name="priority"
          value={form.priority}
          onChange={change}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <label>Status</label>

        <select
          style={styles.input}
          name="status"
          value={form.status}
          onChange={change}
        >
          <option>Raised</option>
          <option>Pending</option>
          <option>Closed</option>
        </select>

        <label>Due Date</label>

        <input
          style={styles.input}
          type="date"
          name="dueDate"
          value={form.dueDate}
          onChange={change}
        />

        <button
          type="submit"
          style={styles.button}
        >
          {id ? "Save Changes" : "Create Task"}
        </button>

        <button
          type="button"
          style={styles.cancelButton}
          onClick={() => navigate("/tasks")}
        >
          Cancel
        </button>

      </form>
    </section>
  );
}

// =====================================
// TASK DETAILS
// =====================================

function TaskDetails({
  tasks,
  updateTask,
  deleteTask
}) {

  const { id } = useParams();
  const navigate = useNavigate();

  const task = tasks.find(
    item => item.id === Number(id)
  );

  if (!task) {
    return (
      <section>
        <h2>Task not found</h2>
        <Link to="/tasks">Back to Tasks</Link>
      </section>
    );
  }

  return (
    <section>

      <p style={styles.eyebrow}>TASK DETAILS</p>

      <h1>{task.title}</h1>

      <div style={styles.card}>

        <p>
          <strong>Description:</strong>{" "}
          {task.description}
        </p>

        <p>
          <strong>Category:</strong> {task.category}
        </p>

        <p>
          <strong>Priority:</strong> {task.priority}
        </p>

        <p>
          <strong>Status:</strong> {task.status}
        </p>

        <p>
          <strong>Raised Date and Time:</strong>{" "}
          {task.createdAt}
        </p>

        <p>
          <strong>Due Date:</strong> {task.dueDate}
        </p>

      </div>

      <Link
        to={`/edit/${task.id}`}
        style={styles.linkButton}
      >
        Edit Task
      </Link>

      <button
        style={styles.smallButton}
        onClick={() => {
          updateTask(task.id, {
            status: "Closed"
          });
          navigate("/completed");
        }}
      >
        Mark Completed
      </button>

      <button
        style={styles.deleteButton}
        onClick={() => {
          if (window.confirm("Delete this task?")) {
            deleteTask(task.id);
            navigate("/tasks");
          }
        }}
      >
        Delete Task
      </button>

    </section>
  );
}

// =====================================
// COMPLETED TASKS
// =====================================

function Completed({ tasks }) {

  const completed = tasks.filter(
    task => task.status === "Closed"
  );

  return (
    <section>

      <p style={styles.eyebrow}>YOUR PROGRESS</p>

      <h1>Completed Tasks</h1>

      {completed.map(task => (
        <TaskCard
          key={task.id}
          task={task}
        />
      ))}

      {completed.length === 0 && <Empty />}

    </section>
  );
}

// =====================================
// EMPTY STATE
// =====================================

function Empty() {

  return (
    <div style={styles.card}>

      <h3>No tasks found</h3>

      <p>Create a new task to get started.</p>

      <Link to="/add">+ Add Task</Link>

    </div>
  );
}

// =====================================
// COMPLETE APPLICATION STYLING
// =====================================

const styles = {

  loginPage: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#eef0f8",
    padding: "20px",
    boxSizing: "border-box"
  },

  loginBox: {
    width: "100%",
    maxWidth: "400px",
    background: "white",
    padding: "28px",
    borderRadius: "15px",
    boxShadow: "0 5px 25px #0002",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    boxSizing: "border-box"
  },

  credentials: {
    background: "#eef0ff",
    padding: "14px",
    borderRadius: "8px",
    marginTop: "12px",
    color: "#333"
  },

  input: {
    width: "100%",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "7px",
    margin: "6px 0",
    boxSizing: "border-box"
  },

  button: {
    padding: "12px",
    background: "#635bdb",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer"
  },

  logout: {
    padding: "10px 16px",
    background: "#635bdb",
    color: "white",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer"
  },

  app: {
    minHeight: "100vh",
    display: "flex",
    flexWrap: "wrap",
    background: "#f5f6fa"
  },

  sidebar: {
    width: "210px",
    minWidth: "160px",
    padding: "20px",
    background: "#24243e",
    color: "white",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    boxSizing: "border-box"
  },

  nav: {
    color: "white",
    textDecoration: "none",
    padding: "11px",
    borderRadius: "7px"
  },

  main: {
    flex: 1,
    minWidth: "280px",
    padding: "20px",
    boxSizing: "border-box"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "10px",
    marginBottom: "28px"
  },

  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))",
    gap: "12px"
  },

  card: {
    background: "white",
    padding: "18px",
    borderRadius: "10px",
    margin: "15px 0",
    boxShadow: "0 2px 8px #0001",
    overflowWrap: "anywhere"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "9px",
    maxWidth: "600px"
  },

  filters: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))",
    gap: "10px"
  },

  smallButton: {
    padding: "8px 12px",
    margin: "8px",
    background: "#635bdb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  deleteButton: {
    padding: "8px 12px",
    margin: "8px",
    background: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  cancelButton: {
    padding: "10px",
    background: "#ddd",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer"
  },

  linkButton: {
    display: "inline-block",
    padding: "10px 14px",
    margin: "8px 0",
    background: "#635bdb",
    color: "white",
    borderRadius: "7px",
    textDecoration: "none"
  },

  eyebrow: {
    color: "#635bdb",
    fontWeight: "bold",
    letterSpacing: "2px"
  }

};
