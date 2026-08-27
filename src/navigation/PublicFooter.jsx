import { Link } from 'react-router-dom';
import Brand from '../components/Brand.jsx';

export default function PublicFooter() {
  return <footer className="footer">
    <div><Brand /><p>Register, verify and recover valuable property with a trusted national registry.</p></div>
    <div><strong>Platform</strong><Link to="/check-device">Check Device</Link><Link to="/how-it-works">How it works</Link><Link to="/report-found">Report found item</Link></div>
    <div><strong>Support</strong><a href="mailto:support@propertyverify.so">Contact support</a><a href="/#trust">Privacy &amp; security</a><a href="mailto:support@propertyverify.so?subject=Som%20Secure%20FAQ">FAQs</a></div>
    <small>© 2026 Som Secure. All rights reserved.</small>
  </footer>;
}
