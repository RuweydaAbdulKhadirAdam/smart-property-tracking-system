import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { useEffect, useState } from 'react';
import Brand from '../components/Brand.jsx';

export default function PublicHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const close = () => setOpen(false);
  useEffect(() => {
    if (location.pathname === '/' && location.hash === '#services') {
      const timer = window.setTimeout(() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      return () => window.clearTimeout(timer);
    }
  }, [location.pathname, location.hash]);
  const goToSection = (event, id) => {
    event.preventDefault();
    close();
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `/#${id}`);
  };
  return <header className="public-header">
    <Brand />
    <nav aria-label="Main navigation">
      <Link to="/" onClick={close}>Home</Link>
      <Link to="/#services" onClick={(event) => goToSection(event, 'services')}>Services</Link>
      <Link to="/#how-it-works" onClick={(event) => goToSection(event, 'how-it-works')}>How It Works</Link>
      <Link to="/#about" onClick={(event) => goToSection(event, 'about')}>About</Link>
      <Link to="/#contact" onClick={(event) => goToSection(event, 'contact')}>Contact</Link>
    </nav>
    <div className="header-actions"><Link className="button ghost" to="/login">Login</Link><Link className="button" to="/register">Create Account</Link></div>
    <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setOpen(!open)}><Menu /></button>
    {open && <div className="mobile-drawer"><Link to="/" onClick={close}>Home</Link><Link to="/#services" onClick={(event) => goToSection(event, 'services')}>Services</Link><Link to="/#how-it-works" onClick={(event) => goToSection(event, 'how-it-works')}>How It Works</Link><Link to="/#about" onClick={(event) => goToSection(event, 'about')}>About</Link><Link to="/#contact" onClick={(event) => goToSection(event, 'contact')}>Contact</Link><Link className="button" to="/login" onClick={close}>Login</Link><Link className="button" to="/register" onClick={close}>Create Account</Link></div>}
  </header>;
}
