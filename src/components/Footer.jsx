import Img from './Img.jsx';
import { footer, SITE_NAME } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="site-footer text-light">
      <div className="container text-center">
        <Img asset="logoFooter" alt={`${SITE_NAME} footer logo`} className="footer-logo" />
        <div className="footer-social">
          {footer.social.map((s) => (
            <a key={s.label} href={s.href} className="btn btn-ghost btn-sm">
              <span className="btn-text">{s.label}</span>
            </a>
          ))}
        </div>
        <p className="footer-copyright">
          {footer.copyright[0]}
          <br />
          {footer.copyright[1]}
        </p>
      </div>
    </footer>
  );
}
