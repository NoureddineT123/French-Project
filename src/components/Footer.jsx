export default function Footer() {
  return (
    <footer className="footer animate-fade-in" style={{ animationDelay: '0.6s' }}>
      <div className="footer-content">
        <div className="footer-logo">Le Nid Délicieux</div>
        <div className="creators-list">
          <span className="creator">Noureddine</span>
          <span className="creator">Adam</span>
          <span className="creator">Fatima</span>
          <span className="creator">Youmna</span>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} Le Nid Délicieux. Tous droits réservés. Gastronomie Expérimentale.
        </div>
      </div>
    </footer>
  );
}
