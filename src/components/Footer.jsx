import { Link } from 'react-router-dom';
import { campuses, contact, grades, social } from '../data/site';
import Img from './Img';
import { SocialIcons } from './Social';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="logo footer-logo"><Img src="images/logo.png" alt="City International School" width="180" height="96" /></Link>
          <p className="muted">Follow Us On</p>
          <SocialIcons links={social} />
        </div>
        <div>
          <h4>OUR CAMPUS</h4>
          <ul>{campuses.map((c) => <li key={c.label}><a href={c.href} target="_blank" rel="noopener noreferrer">{c.label}</a></li>)}</ul>
        </div>
        <div>
          <h4>OUR CLASSES</h4>
          <ul>{grades.map((g) => <li key={g.label}><a href={g.href} target="_blank" rel="noopener noreferrer">{g.label.replace(/\b\w+/g, (w) => w[0] + w.slice(1).toLowerCase())}</a></li>)}</ul>
        </div>
        <div>
          <h4>GET CONNECTED</h4>
          <ul className="contact-list">
            <li><a href={`tel:${contact.tel}`}>📞 {contact.phone}</a></li>
            <li><a href={`mailto:${contact.email}`}>✉️ {contact.email}</a></li>
            <li>📍 {contact.address}</li>
            <li>Follow us on Facebook: <a href={social.facebook} target="_blank" rel="noopener noreferrer">CIS Manas City</a></li>
          </ul>
        </div>
      </div>
      <div className="copyright">
        <div className="container">
          <span>Copyright © {new Date().getFullYear()} www.ciseducation.org</span>
          <span>
            <a href="https://ciseducation.org/PrivacyPolicy.html" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
            {' · '}
            <a href="https://ciseducation.org/RefundPolicy.html" target="_blank" rel="noopener noreferrer">Refund &amp; Cancellation Policy</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
