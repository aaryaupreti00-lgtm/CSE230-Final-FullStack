import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import apiClient from '../api/apiClient';

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await apiClient.post('/auth/register', form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot reach the server');
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h1>🌷 Create account</h1>
      {error && <p className="error" role="alert">{error}</p>}
      <input name="username" placeholder="Username" value={form.username} onChange={change} required />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
      <input name="password" type="password" placeholder="Password (6+ characters)" minLength={6} value={form.password} onChange={change} required />
      <button>Sign up</button>
      <p>Have an account? <Link to="/login">Login</Link></p>
    </form>
  );
}
