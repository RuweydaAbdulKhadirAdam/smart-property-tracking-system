import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PublicLayout from '../../../layouts/PublicLayout.jsx';
import { apiRequest } from '../../../services/apiClient.js';

export default function RegisterShopkeeperPage() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '', shopName: '', businessLicense: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  async function submit(event) {
    event.preventDefault(); setError('');
    try {
      const data = await apiRequest('/auth/register/shopkeeper', { method: 'POST', body: JSON.stringify(form) });
      localStorage.setItem('accessToken', data.accessToken); localStorage.setItem('user', JSON.stringify(data.user)); navigate('/shopkeeper/dashboard');
    } catch (requestError) { setError(requestError.message || 'Unable to create shopkeeper account.'); }
  }
  return <PublicLayout><main className="auth-wrap"><div className="auth-card"><p className="eyebrow">SHOPKEEPER ACCESS</p><h1>Register your shop</h1><p>Create a verified account for device checks and purchase records.</p><form className="form" onSubmit={submit}>{[['fullName','Full name'],['email','Email'],['password','Password'],['shopName','Shop name'],['businessLicense','Business license']].map(([name,label]) => <label className="field" key={name}><span>{label}</span><input name={name} type={name === 'password' ? 'password' : 'text'} value={form[name]} onChange={update} required /></label>)}{error && <div className="form-error">{error}</div>}<button className="button wide">Create shopkeeper account</button><p className="form-note">Already registered? <Link to="/login">Login</Link></p></form></div></main></PublicLayout>;
}
