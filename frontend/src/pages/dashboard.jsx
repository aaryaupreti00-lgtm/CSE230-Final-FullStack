import { useContext, useEffect, useState } from 'react';
import apiClient from '../api/apiClient';
import { AuthContext } from '../context/authContext';

const empty = { title: '', description: '', dueDate: '' };
const message = (err) => err.response?.data?.message || 'Cannot reach the server';

export default function Dashboard() {
  const { logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    apiClient.get('/tasks')
      .then((res) => setTasks(res.data))
      .catch((err) => setError(message(err)))
      .finally(() => setLoading(false));
  }, []);

  // Runs a request, with a busy state and error bar
  const run = async (action) => {
    setError('');
    setBusy(true);
    try {
      await action();
    } catch (err) {
      setError(message(err));
    } finally {
      setBusy(false);
    }
  };

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const reset = () => { setForm(empty); setEditId(null); };
  const replace = (task) => setTasks((list) => list.map((t) => (t._id === task._id ? task : t)));

  // CREATE and EDIT
  const save = (e) => {
    e.preventDefault();
    run(async () => {
      if (editId) {
        const res = await apiClient.put(`/tasks/${editId}`, form);
        replace(res.data);
      } else {
        const res = await apiClient.post('/tasks', form);
        setTasks((list) => [...list, res.data]);
      }
      reset();
    });
  };

  const startEdit = (t) => {
    setEditId(t._id);
    setForm({ title: t.title, description: t.description, dueDate: t.dueDate.slice(0, 10) });
  };

  // COMPLETE
  const toggle = (t) => run(async () => {
    const res = await apiClient.put(`/tasks/${t._id}`, { isCompleted: !t.isCompleted });
    replace(res.data);
  });

  // DELETE: removed from screen only after the server succeeds
  const remove = (id) => run(async () => {
    await apiClient.delete(`/tasks/${id}`);
    setTasks((list) => list.filter((t) => t._id !== id));
    if (id === editId) reset();
  });

  return (
    <div className="card wide">
      <h1>💜 My Tasks</h1>
      <button onClick={logout}>Logout</button>
      {error && <p className="error" role="alert">{error}</p>}

      <form onSubmit={save}>
        <input name="title" aria-label="Title" placeholder="Title" value={form.title} onChange={change} required />
        <textarea name="description" aria-label="Description" placeholder="Description" value={form.description} onChange={change} />
        <input name="dueDate" aria-label="Due date" type="date" value={form.dueDate} onChange={change} required />
        <button disabled={busy}>{editId ? 'Save changes' : 'Add task'}</button>
        {editId && <button type="button" onClick={reset}>Cancel</button>}
      </form>

      {loading && [1, 2, 3].map((n) => <div key={n} className="skeleton" />)}
      {!loading && !error && tasks.length === 0 && <p>No tasks yet. Add your first one ✨</p>}

      <div className="grid">
        {tasks.map((t) => (
          <article key={t._id} className={t.isCompleted ? 'task done' : 'task'}>
            <h3>{t.title}</h3>
            <p>{t.description}</p>
            <p>📅 {t.dueDate.slice(0, 10)}</p>
            <button disabled={busy} onClick={() => toggle(t)}>{t.isCompleted ? 'Undo' : 'Complete'}</button>
            <button disabled={busy} onClick={() => startEdit(t)}>Edit</button>
            <button disabled={busy} onClick={() => remove(t._id)}>Delete</button>
          </article>
        ))}
      </div>
    </div>
  );
}