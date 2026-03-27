import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-brand">Casey Sinoy</div>
        <div className="footer-divider"></div>
        <nav className="nav">
          <Link href="/projects">Projects</Link>
          <Link href="/experience">Experience</Link>
          <Link href="/blog">Blog</Link>
        </nav>
        <p className="m-0">&copy; {new Date().getFullYear()} Casey Sinoy. All rights reserved.</p>
      </div>
    </footer>
  )
}
