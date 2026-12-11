
import React, { useState, useEffect } from 'react';
import {
  Routes,
  Route,
  NavLink,
  Link,
  Navigate,
  useNavigate,
  useParams
} from 'react-router-dom';

const initialTasks = [
  {
    id: 1,
    title: 'Complete Assignment 6',
    description: 'Build and deploy the React Task Manager.',
    category: 'Academic',
    priority: 'High',
    status: 'Pending',
    date: '2026-08-28',
    createdAt: new Date().toLocaleString()
  }
];

// MAIN APP
function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem('assignment6-login') === 'true'
  );

  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('assignment6-tasks');
      return saved ? JSON.parse(saved) : initialTasks;
    } catch {
      return initialTasks;
    }
  });

  useEffect(() => {
    localStorage.setItem('assignment6-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const login = () => {
    localStorage.setItem('assignment6-login', 'true');
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('assignment6-login');
    setIsAuthenticated(false);
  };

  const addTask = (task) => {
    setTasks(prev => [
      ...prev,
      {
        ...task,
        id: Date.now(),
        createdAt: new Date().toLocaleString()
      }
    ]);
  };

  const updateTask = (id, updated) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === Number(id)
          ? { ...task, ...updated }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(prev =>
      prev.filter(task => task.id !== Number(id))
    );
  };

  return (
    <Routes>
      <Route
        path="/login"
        element={
          <Login
            onLogin={login}
            isAuthenticated={isAuthenticated}
          />
        }
      />

      <Route
        path="/*"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <TaskManager
              tasks={tasks}
              addTask={addTask}
              updateTask={updateTask}
              deleteTask={deleteTask}
              onLogout={logout}
            />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

// BASIC PROTECTED ROUTE
function ProtectedRoute({ isAuthenticated, children }) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// LOGIN PAGE
function Login({ onLogin, isAuthenticated }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const submit = (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password.');
      return;
    }

    onLogin();
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: '#f3f4f6',
      padding: '20px'
    }}>
      <form
        onSubmit={submit}
        style={{
          background: 'white',
          padding: '35px',
          borderRadius: '15px',
          width: '100%',
          maxWidth: '380px',
          boxShadow: '0 5px 25px rgba(0,0,0,0.1)'
        }}
      >
        <h1 style={{ textAlign: 'center' }}>✦ TaskFlow</h1>
        <h2 style={{ textAlign: 'center' }}>Welcome Back</h2>
        <p style={{ textAlign: 'center', color: '#666' }}>
          Login to access your Task Manager
        </p>

        <label>Username</label>
        <input
          style={inputStyle}
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <label>Password</label>
        <input
          style={inputStyle}
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        {error && (
          <p style={{ color: 'red' }}>{error}</p>
        )}

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '13px',
            marginTop: '15px',
            background: '#5145cd',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            cursor: 'pointer'
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '12px',
  margin: '8px 0 18px',
  border: '1px solid #ddd',
  borderRadius: '7px',
  boxSizing: 'border-box'
};

// TASK MANAGER LAYOUT AND ROUTES
function TaskManager({
  tasks,
  addTask,
  updateTask,
  deleteTask,
  onLogout
}) {
  return (
    <div className="app">
      <aside className="sidebar">
        <h2>✦ TaskFlow</h2>
        <p className="side-label">WORKSPACE</p>

        <nav>
          <NavLink to="/" end>▦ Dashboard</NavLink>
          <NavLink to="/tasks">☷ All Tasks</NavLink>
          <NavLink to="/add">＋ Add Task</NavLink>
          <NavLink to="/completed">✓ Completed</NavLink>
        </nav>

        <div className="sidebar-bottom">
          <span>Assignment 6</span>
          <small>Task Management System</small>
          <button onClick={onLogout}>Logout</button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span>My Workspace</span>
          <span className="profile">👤 My Account</span>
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
                onDelete={deleteTask}
                onUpdate={updateTask}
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
                onDelete={deleteTask}
                onUpdate={updateTask}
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

// DASHBOARD
function Dashboard({ tasks }) {
  const pending = tasks.filter(t => t.status !== 'Closed');
  const completed = tasks.filter(t => t.status === 'Closed');

  return (
    <section className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your task overview.</p>
        </div>
        <Link className="primary-btn" to="/add">
          ＋ New Task
        </Link>
      </div>

      <div className="stats-grid">
        <Stat title="Total Tasks" value={tasks.length} icon="☷" />
        <Stat title="Pending Tasks" value={pending.length} icon="◷" />
        <Stat title="Completed" value={completed.length} icon="✓" />
        <Stat
          title="High Priority"
          value={tasks.filter(t => t.priority === 'High').length}
          icon="⚑"
        />
      </div>

      <div className="section-heading">
        <h2>Recent Tasks</h2>
        <Link to="/tasks">View all →</Link>
      </div>

      <div className="task-list">
        {tasks.slice(-5).reverse().map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
        {tasks.length === 0 && <Empty />}
      </div>
    </section>
  );
}

function Stat({ title, value, icon }) {
  return (
    <div className="stat-card">
      <span className="stat-icon">{icon}</span>
      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  );
}

// ALL TASKS, SEARCH AND FILTERS
function TaskList({ tasks, onDelete, onUpdate }) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [priority, setPriority] = useState('All');
  const [category, setCategory] = useState('All');

  const filtered = tasks.filter(task =>
    (
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase())
    ) &&
    (status === 'All' || task.status === status) &&
    (priority === 'All' || task.priority === priority) &&
    (category === 'All' || task.category === category)
  );

  return (
    <section className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">WORKSPACE</p>
          <h1>All Tasks</h1>
          <p>Manage and organize all your tasks.</p>
        </div>
        <Link className="primary-btn" to="/add">
          ＋ Add Task
        </Link>
      </div>

      <div className="filters">
        <input
          placeholder="Search tasks..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option value="All">All Status</option>
          <option value="Raised">Raised</option>
          <option value="Pending">Pending</option>
          <option value="Closed">Closed</option>
        </select>

        <select value={priority} onChange={e => setPriority(e.target.value)}>
          <option value="All">All Priority</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="Academic">Academic</option>
          <option value="Personal">Personal</option>
        </select>
      </div>

      <div className="task-list">
        {filtered.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={onDelete}
            onUpdate={onUpdate}
          />
        ))}
        {filtered.length === 0 && <Empty />}
      </div>
    </section>
  );
}

// TASK CARD
function TaskCard({ task, onDelete, onUpdate }) {
  return (
    <div className="task-card">
      <div className="task-card-main">
        <div className="task-title-row">
          <h3>{task.title}</h3>
          <span className={`badge ${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>
        </div>

        <p>{task.description}</p>

        <div className="task-meta">
          <span>{task.category}</span>
          <span>{task.date}</span>
          <span className={`badge ${task.status.toLowerCase()}`}>
            {task.status}
          </span>
        </div>
      </div>

      <div className="task-actions">
        <Link to={`/task/${task.id}`}>View</Link>

        {onUpdate && task.status !== 'Closed' && (
          <button onClick={() => onUpdate(task.id, { status: 'Closed' })}>
            Complete
          </button>
        )}

        {onDelete && (
          <button
            className="delete-btn"
            onClick={() => {
              if (window.confirm('Delete this task?')) {
                onDelete(task.id);
              }
            }}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}

// ADD AND EDIT TASK
function TaskForm({ onSave, tasks }) {
  const navigate = useNavigate();
  const { id } = useParams();

  const existing = tasks?.find(t => t.id === Number(id));

  const [form, setForm] = useState(() => ({
    title: existing?.title || '',
    description: existing?.description || '',
    category: existing?.category || 'Academic',
    priority: existing?.priority || 'Medium',
    status: existing?.status || 'Raised',
    date: existing?.date || '2026-08-28'
  }));

  const change = e => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const submit = e => {
    e.preventDefault();

    if (!form.title.trim()) {
      alert('Please enter a task title.');
      return;
    }

    if (id) {
      onSave(id, form);
    } else {
      onSave(form);
    }

    navigate('/tasks');
  };

  return (
    <section className="page">
      <p className="eyebrow">TASK MANAGEMENT</p>
      <h1>{id ? 'Edit Task' : 'Create New Task'}</h1>
      <p>Fill in the details below.</p>

      <form className="task-form" onSubmit={submit}>
        <label>Task Title</label>
        <input
          name="title"
          value={form.title}
          onChange={change}
          placeholder="Enter task title"
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={change}
          placeholder="Describe your task..."
        />

        <label>Category</label>
        <select name="category" value={form.category} onChange={change}>
          <option>Academic</option>
          <option>Personal</option>
        </select>

        <label>Priority</label>
        <select name="priority" value={form.priority} onChange={change}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <label>Status</label>
        <select name="status" value={form.status} onChange={change}>
          <option>Raised</option>
          <option>Pending</option>
          <option>Closed</option>
        </select>

        <label>Due Date</label>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={change}
        />

        <div className="form-actions">
          <button className="primary-btn" type="submit">
            {id ? 'Save Changes' : 'Create Task'}
          </button>
          <button type="button" onClick={() => navigate(-1)}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

// TASK DETAILS
function TaskDetails({ tasks, onDelete, onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const task = tasks.find(t => t.id === Number(id));

  if (!task) {
    return (
      <section className="page">
        <h1>Task not found</h1>
        <Link to="/tasks">Back to Tasks</Link>
      </section>
    );
  }

  return (
    <section className="page">
      <p className="eyebrow">TASK DETAILS</p>
      <h1>{task.title}</h1>

      <div className="details-card">
        <p><strong>Description:</strong> {task.description || 'No description'}</p>
        <p><strong>Category:</strong> {task.category}</p>
        <p><strong>Priority:</strong> {task.priority}</p>
        <p><strong>Status:</strong> {task.status}</p>
        <p><strong>Due Date:</strong> {task.date}</p>
        <p><strong>Raised Date & Time:</strong> {task.createdAt}</p>
      </div>

      <div className="form-actions">
        <Link className="primary-btn" to={`/edit/${task.id}`}>
          Edit Task
        </Link>

        {task.status !== 'Closed' && (
          <button onClick={() => {
            onUpdate(task.id, { status: 'Closed' });
            navigate('/tasks');
          }}>
            Mark Completed
          </button>
        )}

        <button className="delete-btn" onClick={() => {
          if (window.confirm('Delete this task?')) {
            onDelete(task.id);
            navigate('/tasks');
          }
        }}>
          Delete
        </button>
      </div>
    </section>
  );
}

// COMPLETED TASKS
function Completed({ tasks }) {
  const completed = tasks.filter(t => t.status === 'Closed');

  return (
    <section className="page">
      <p className="eyebrow">YOUR PROGRESS</p>
      <h1>Completed Tasks</h1>
      <p>All your finished tasks in one place.</p>

      <div className="task-list">
        {completed.map(task => (
          <TaskCard key={task.id} task={task} />
        ))}
        {completed.length === 0 && <Empty />}
      </div>
    </section>
  );
}

// EMPTY STATE
function Empty() {
  return (
    <div className="empty-state">
      <span>☷</span>
      <h3>No tasks found</h3>
      <p>Create a new task to get started.</p>
      <Link to="/add" className="primary-btn">
        ＋ Add Task
      </Link>
    </div>
  );
}

export default App;
