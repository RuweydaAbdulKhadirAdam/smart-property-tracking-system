import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, AlertTriangle, ArrowRight, CheckCircle2, Eye, Package, Plus, ShieldCheck } from 'lucide-react';
import DashboardLayout from '../../layouts/DashboardLayout.jsx';
import ProtectedRoute from '../../routes/ProtectedRoute.jsx';
import RoleRoute from '../../routes/RoleRoute.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { apiRequest } from '../../services/apiClient.js';
import { getProperties } from '../../services/propertyService.js';
import StatusBadge from '../../components/StatusBadge.jsx';
import EmptyState from '../../components/EmptyState.jsx';

const cards = [
  ['totalProperties', 'Total properties', Package],
  ['activeProperties', 'Active properties', CheckCircle2],
  ['lostProperties', 'Lost properties', AlertTriangle],
  ['stolenProperties', 'Stolen properties', AlertTriangle],
  ['recoveredProperties', 'Recovered', ShieldCheck],
  ['pendingTransfers', 'Pending transfers', ArrowRight],
];

function formatDate(value) {
  return value ? new Date(value).toLocaleDateString() : '—';
}

export default function UserDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [properties, setProperties] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([apiRequest('/dashboard/user'), getProperties()])
      .then(([dashboard, items]) => { setData(dashboard); setProperties(items); })
      .catch((requestError) => setError(requestError.message || 'Unable to load your dashboard.'));
  }, []);

  const recent = properties?.slice().sort((a, b) => new Date(b.createdAt || b.registeredAt) - new Date(a.createdAt || a.registeredAt)).slice(0, 4) || [];
  const total = data?.totalProperties || 0;

  return <ProtectedRoute><RoleRoute role="USER"><DashboardLayout><section className="page-content user-dashboard">
    <div className="page-heading dashboard-heading"><div><p className="eyebrow">PROPERTY VERIFY</p><h1>Welcome back{user?.firstName ? `, ${user.firstName}` : ''}</h1><p>Here is the current overview of your registered electronics.</p></div><Link className="button" to="/user/properties/register"><Plus size={16}/> Register property</Link></div>
    {error && <div className="form-error">{error}</div>}
    <div className="stat-grid dashboard-stats">{cards.map(([key, label, Icon]) => <div className="stat-card" key={key}><span className="stat-icon"><Icon size={18}/></span><div><strong>{data ? data[key] ?? 0 : '—'}</strong><small>{label}</small></div></div>)}</div>
    <div className="dashboard-grid">
      <div className="panel activity-panel"><div className="panel-title"><h3>Recent properties</h3><Link to="/user/properties">View all <ArrowRight size={13}/></Link></div>{recent.length ? <div className="activity-list">{recent.map((item) => <Link className="activity-row" to={`/user/properties/${item._id}`} key={item._id}><span className="activity-icon"><Package size={17}/></span><span><strong>{item.brand} {item.model}</strong><small>{item.propertyCode} · Registered {formatDate(item.createdAt || item.registeredAt)}</small></span><StatusBadge status={item.status}/><Eye size={16}/></Link>)}</div> : <EmptyState>{properties === null ? 'Loading your properties…' : 'No properties registered yet.'}</EmptyState>}</div>
      <div className="panel analytics-panel"><div className="panel-title"><h3>Property status</h3><Activity size={17}/></div><div className="donut" style={{ '--active': `${total ? ((data?.activeProperties || 0) / total) * 100 : 0}%` }}><div><strong>{data ? total : '—'}</strong><small>Total</small></div></div><div className="status-legend">{cards.slice(1, 5).map(([key, label]) => <div key={key}><span className={`legend-dot ${key}`}/><span>{label}</span><strong>{data ? data[key] ?? 0 : '—'}</strong></div>)}</div></div>
    </div>
    <div className="panel dashboard-actions"><div className="panel-title"><h3>Quick actions</h3></div><div className="quick-actions"><Link to="/user/properties/register"><Plus size={16}/> Register a property</Link><Link to="/check-device"><ShieldCheck size={16}/> Check a device</Link><Link to="/user/reports"><Activity size={16}/> Track my reports</Link><Link to="/user/notifications"><AlertTriangle size={16}/> View notifications</Link></div></div>
  </section></DashboardLayout></RoleRoute></ProtectedRoute>;
}
