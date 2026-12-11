
import React, { useState, useEffect } from 'react';
import {
  Routes, Route, NavLink, Link,
  useNavigate, useParams
} from 'react-router-dom';

const initialTasks = [
  {
    id: 1,
    title: 'Complete Assignment 6',
    description: 'Build and deploy the React Task Manager.',
    category: 'Academic',
    priority: 'High',
    status: 'Pending',
    date: new Date().toISOString().slice(0, 10),
    createdAt: new Date().toLocaleString()
  },
  {
    id: 2,
    title: 'Prepare study notes',
    description: 'Complete important examination notes.',
    category: 'Academic',
    priority: 'Medium',
    status: 'Raised',
    date: new Date().toISOString().slice(0, 10),
    createdAt: new Date().toLocaleString()
  }
];

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('assignment6-tasks')) || initialTasks;
    } catch {
      return initialTasks;
    }
  });

  useEffect(() => {
    localStorage.setItem('assignment6-tasks', JSON.stringify(tasks));
  }, [tasks]);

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
    setTasks(prev => prev.map(t =>
      t.id === Number(id) ? { ...t, ...updated } : t
    ));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== Number(id)));
  };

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
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span>My Workspace</span>
          <span className="profile">👤 My Account</span>
        </header>

        <Routes>
          <Route path="/" element={<Dashboard tasks={tasks} />} />
          <Route path="/tasks" element={
            <TaskList tasks={tasks} onDelete={deleteTask}
              onUpdate={updateTask} />
          } />
          <Route path="/add" element={
            <TaskForm onSave={addTask} />
          } />
          <Route path="/edit/:id" element={
            <TaskForm tasks={tasks} onSave={updateTask} />
          } />
          <Route path="/task/:id" element={
            <TaskDetails tasks={tasks} onDelete={deleteTask}
              onUpdate={updateTask} />
          } />
          <Route path="/completed" element={
            <Completed tasks={tasks} />
          } />
          <Route path="*" element={<h2>Page not found</h2>} />
        </Routes>
      </main>
    </div>
  );
}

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
        <Link className="primary-btn" to="/add">＋ New Task</Link>
      </div>

      <div className="stats-grid">
        <Stat title="Total Tasks" value={tasks.length} icon="☷" />
        <Stat title="Pending Tasks" value={pending.length} icon="◷" />
        <Stat title="Completed" value={completed.length} icon="✓" />
        <Stat title="High Priority" value={tasks.filter(t => t.priority === 'High').length} icon="⚑" />
      </div>

      <div className="section-heading">
        <h2>Recent Tasks</h2>
        <Link to="/tasks">View all →</Link>
      </div>

      <div className="task-list">
        {tasks.slice(-5).reverse().map(task =>
          <TaskCard key={task.id} task={task} />
        )}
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

function TaskList({ tasks, onDelete, onUpdate }) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [priority, setPriority] = useState('All');

  const filtered = tasks.filter(t =>
    (t.title.toLowerCase().includes(search.toLowerCase())) &&
    (status === 'All' || t.status === status) &&
    (priority === 'All' || t.priority === priority)
  );

  return (
    <section className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">WORKSPACE</p>
          <h1>All Tasks</h1>
          <p>Manage and organize all your tasks.</p>
        </div>
        <Link className="primary-btn" to="/add">＋ Add Task</Link>
      </div>

      <div className="filters">
        <input placeholder="Search tasks..." value={search}
          onChange={e => setSearch(e.target.value)} />
        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option>All</option>
          <option>Raised</option>
          <option>Pending</option>
          <option>Closed</option>
        </select>
        <select value={priority} onChange={e => setPriority(e.target.value)}>
          <option>All</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>

      <div className="task-list">
        {filtered.map(task =>
          <TaskCard key={task.id} task={task}
            onDelete={onDelete} onUpdate={onUpdate} />
        )}
        {filtered.length === 0 && <Empty />}
      </div>
    </section>
  );
}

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
        {onUpdate && task.status !== 'Closed' &&
          <button onClick={() => onUpdate(task.id, { status: 'Closed' })}>
            Complete
          </button>}
        {onDelete &&
          <button className="delete-btn"
            onClick={() => {
              if (window.confirm('Delete this task?')) onDelete(task.id);
            }}>
            Delete
          </button>}
      </div>
    </div>
  );
}

function TaskForm({ onSave, tasks }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const existing = tasks?.find(t => t.id === Number(id));

  const [form, setForm] = useState({
    title: existing?.title || '',
    description: existing?.description || '',
    category: existing?.category || 'Academic',
    priority: existing?.priority || 'Medium',
    status: existing?.status || 'Raised',
    date: existing?.date || new Date().toISOString().slice(0, 10)
  });

  const change = e => setForm({
    ...form,
    [e.target.name]: e.target.value
  });

  const submit = e => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (id) onSave(id, form);
    else onSave(form);
    navigate('/tasks');
  };

  return (
    <section className="page">
      <p className="eyebrow">TASK MANAGEMENT</p>
      <h1>{id ? 'Edit Task' : 'Create New Task'}</h1>
      <p>Fill in the details below.</p>

      <form className="task-form" onSubmit={submit}>
        <label>Task Title</label>
        <input name="title" value={form.title}
          onChange={change} placeholder="Enter task title" required />

        <label>Description</label>
        <textarea name="description" value={form.description}
          onChange={change} placeholder="Describe your task..." />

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
        <input type="date" name="date" value={form.date} onChange={change} />

        <div className="form-actions">
          <button className="primary-btn" type="submit">
            {id ? 'Save Changes' : 'Create Task'}
          </button>
          <button type="button" onClick={() => navigate(-1)}>Cancel</button>
        </div>
      </form>
    </section>
  );
}

function TaskDetails({ tasks, onDelete, onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = tasks.find(t => t.id === Number(id));

  if (!task) return <section className="page"><h1>Task not found</h1>
    <Link to="/tasks">Back to Tasks</Link></section>;

  return (
    <section className="page">
      <p className="eyebrow">TASK DETAILS</p>
      <h1>{task.title}</h1>
      <div className="details-card">
        <p><strong>Description:</strong> {task.description || 'No description'}</p>
        <p><strong>Category:</strong> {task.category}</p>
        <p><strong>Priority:</strong> {task.priority}</p>
        <p><strong>Status:</strong> {task.status}</p>
        <p><strong>Due date:</strong> {task.date}</p>
        <p><strong>Raised on:</strong> {task.createdAt}</p>
      </div>
      <div className="form-actions">
        <Link className="primary-btn" to={`/edit/${task.id}`}>Edit Task</Link>
        <button onClick={() => {
          onUpdate(task.id, { status: 'Closed' });
          navigate('/tasks');
        }}>Mark Completed</button>
        <button className="delete-btn" onClick={() => {
          if (window.confirm('Delete this task?')) {
            onDelete(task.id);
            navigate('/tasks');
          }
        }}>Delete</button>
      </div>
    </section>
  );
}

function Completed({ tasks }) {
  const completed = tasks.filter(t => t.status === 'Closed');

  return (
    <section className="page">
      <p className="eyebrow">YOUR PROGRESS</p>
      <h1>Completed Tasks</h1>
      <p>All your finished tasks in one place.</p>
      <div className="task-list">
        {completed.map(task => <TaskCard key={task.id} task={task} />)}
        {completed.length === 0 && <Empty />}
      </div>
    </section>
  );
}

function Empty() {
  return <div className="empty-state">
    <span>☷</span>
    <h3>No tasks found</h3>
    <p>Create a new task to get started.</p>
    <Link to="/add" className="primary-btn">＋ Add Task</Link>
  </div>;
}

export default App;
