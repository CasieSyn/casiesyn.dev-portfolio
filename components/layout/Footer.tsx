import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <p className="footer-brand">Casey Sinoy</p>
          <nav className="nav" aria-label="Footer">
            <Link href="/projects">Projects</Link>
            <Link href="/experience">Experience</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/#contactus">Contact</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Casey Sinoy. All rights reserved.</p>
          <p>Sarangani Province, Philippines</p>
        </div>
      </div>
    </footer>
  )
}
