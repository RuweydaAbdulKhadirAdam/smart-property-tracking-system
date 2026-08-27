import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PublicLayout from '../../../layouts/PublicLayout.jsx';
import { useAuth } from '../../../context/AuthContext.jsx';

const emptyForm = { identifier: '', password: '' };

function Field({ label, ...props }) {
  return <label className="field"><span>{label}</span><input {...props} required /></label>;
}

export default function LoginPage() {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setForm({ ...emptyForm });
    setError('');
  }, []);

  async function submit(event) {
    event.preventDefault();
    try {
      nav(await login(form));
    } catch (loginError) {
      setError(loginError.message);
    }
  }

  return <PublicLayout hideHeader hideFooter><main className="auth-wrap auth-standalone"><div className="auth-card">
    <p className="eyebrow">SECURE ACCESS</p><h1>Welcome back</h1>
    <p>Sign in to manage your property records and trusted activity.</p>
    <form className="form" onSubmit={submit} autoComplete="off">
      <Field label="Email or phone" name="login-identifier" autoComplete="off" autoCapitalize="none" spellCheck="false" value={form.identifier} onChange={event => setForm({ ...form, identifier: event.target.value })} />
      <Field label="Password" name="login-password" type="password" autoComplete="new-password" value={form.password} onChange={event => setForm({ ...form, password: event.target.value })} />
      {error && <div className="form-error">{error}</div>}
      <button className="button wide" disabled={isLoading}>{isLoading ? 'Signing in…' : 'Login'}</button>
      <p className="form-note">New to SomSecure? <Link to="/register">Create an account</Link></p>
    </form>
  </div></main></PublicLayout>;
}
