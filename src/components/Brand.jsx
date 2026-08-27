import { Link } from 'react-router-dom';
import logo from '../images/logo.jpeg';

export default function Brand({ dark = false }) {
  return <Link className={`brand ${dark ? 'brand-dark' : ''}`} to="/"><img src={logo} alt="Som Secure logo" /><span>SOM <b>SECURE</b><small>Protect · Verify · Recover</small></span></Link>;
}
