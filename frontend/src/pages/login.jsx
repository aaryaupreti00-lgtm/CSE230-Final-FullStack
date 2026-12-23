import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import apiClient from '../api/apiClient';
import { AuthContext } from '../context/authContext';

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res = await apiClient.post('/auth/login', { identifier, password });
      login(res.data.token);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Cannot reach the server');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h1>🌸 Aarya's To-Do</h1>
      <h2>Login</h2>
      {error && <p className="error" role="alert">{error}</p>}
      <input placeholder="Username or email" value={identifier} onChange={(e) => setIdentifier(e.target.value)} required />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button disabled={busy}>{busy ? 'Please wait…' : 'Login'}</button>
      <p>New here? <Link to="/signup">Sign up</Link></p>
    </form>
  );
}
