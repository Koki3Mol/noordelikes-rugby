import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Noordelikes Rugby Club</h3>
          <p>Amateur rugby in Polokwane since 1970.</p>
          <p>101 Vermikuliet St, Polokwane Ext 8, Polokwane, 0700, South Africa</p>
        </div>
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link href="#home">Home</Link></li>
            <li><Link href="#about">About</Link></li>
            <li><Link href="#team">Team</Link></li>
            <li><Link href="#schedule">Schedule</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Connect</h3>
          <div className="social-links">
            <a href="https://www.facebook.com/Pietersburgnoordelikesrugby/" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook"></i>
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Noordelikes Rugby Club. All rights reserved.</p>
      </div>
    </footer>
  )
}