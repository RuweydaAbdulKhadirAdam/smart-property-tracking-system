import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout.jsx';
import ProtectedRoute from '../../routes/ProtectedRoute.jsx';
import RoleRoute from '../../routes/RoleRoute.jsx';
import { createProperty } from '../../services/propertyService.js';

const categories = [
  ['SMARTPHONE', 'Smartphone'],
  ['FEATURE_PHONE', 'Normal phone'],
  ['TABLET', 'Tablet'],
  ['IPAD', 'iPad'],
  ['LAPTOP', 'Laptop'],
  ['DESKTOP', 'Desktop computer'],
  ['SMARTWATCH', 'Smartwatch'],
  ['CAMERA', 'Digital camera'],
  ['GAME_CONSOLE', 'Game console'],
  ['OTHER_ELECTRONIC', 'Other electronic device'],
];
const initialForm = { category: 'SMARTPHONE', brand: '', model: '', color: '', description: '', imei1: '', imei2: '', serialNumber: '' };

function validImei(value) {
  if (!/^\d{15}$/.test(value)) return false;
  const sum = [...value].reduce((total, digit, index) => {
    const number = Number(digit) * (index % 2 ? 2 : 1);
    return total + (number > 9 ? number - 9 : number);
  }, 0);
  return sum % 10 === 0;
}

export default function RegisterProperty() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const update = (event) => {
    const { name, value } = event.target;
    const nextValue = ['imei1', 'imei2'].includes(name) ? value.replace(/\D/g, '').slice(0, 15) : value;
    setForm((current) => ({ ...current, [name]: nextValue }));
  };

  async function submit(event) {
    event.preventDefault(); setError(''); setSaving(true);
    try {
      const identifiers = Object.fromEntries(Object.entries({ imei1: form.imei1.trim(), imei2: form.imei2.trim(), serialNumber: form.serialNumber.trim() }).filter(([, value]) => value));
      if (!Object.keys(identifiers).length) throw new Error('Enter at least one IMEI or serial number.');
      for (const name of ['imei1', 'imei2']) {
        if (identifiers[name] && !validImei(identifiers[name])) throw new Error(`${name.toUpperCase()} must be 15 digits with a valid IMEI checksum. Try 490154203237518 as a test value.`);
      }
      if (identifiers.imei1 && identifiers.imei1 === identifiers.imei2) throw new Error('IMEI 1 and IMEI 2 must be different. Leave IMEI 2 empty if the device has only one IMEI.');
      await createProperty({ category: form.category, brand: form.brand.trim(), model: form.model.trim(), color: form.color.trim() || undefined, description: form.description.trim() || undefined, identifiers });
      navigate('/user/properties');
    } catch (requestError) { setError(requestError.message || 'Unable to register this property.'); }
    finally { setSaving(false); }
  }

  return <ProtectedRoute><RoleRoute role="USER"><DashboardLayout><section className="page-content">
    <div className="page-heading"><div><p className="eyebrow">PROPERTY REGISTRY</p><h1>Register property</h1><p>Add the device details and one or more identifiers.</p></div></div>
    <form className="panel property-form form" onSubmit={submit}>
      {error && <div className="form-error">{error}</div>}
      <div className="form-grid">
        <label>Category<select name="category" value={form.category} onChange={update}>{categories.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
        <label>Brand<input name="brand" value={form.brand} onChange={update} required placeholder="Apple" /></label>
        <label>Model<input name="model" value={form.model} onChange={update} required placeholder="iPhone 15 Pro" /></label>
        <label>Color<input name="color" value={form.color} onChange={update} placeholder="Black" /></label>
      </div>
      <div className="form-grid">
        <label>IMEI 1<input name="imei1" value={form.imei1} onChange={update} inputMode="numeric" maxLength="15" pattern="[0-9]{15}" placeholder="e.g. 490154203237518" /></label>
        <label>IMEI 2<input name="imei2" value={form.imei2} onChange={update} inputMode="numeric" maxLength="15" pattern="[0-9]{15}" placeholder="Optional second IMEI" /></label>
        <label>Serial number<input name="serialNumber" value={form.serialNumber} onChange={update} placeholder="Optional serial number" /></label>
      </div>
      <label>Description<textarea name="description" value={form.description} onChange={update} rows="4" maxLength="2000" placeholder="Describe the property (optional)" /></label>
      <div className="form-actions"><button className="button" type="submit" disabled={saving}>{saving ? 'Registering…' : 'Register property'}</button><button className="button secondary" type="button" onClick={() => navigate('/user/properties')}>Cancel</button></div>
    </form>
  </section></DashboardLayout></RoleRoute></ProtectedRoute>;
}
