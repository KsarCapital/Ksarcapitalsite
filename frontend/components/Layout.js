import Head from 'next/head'
import Link from 'next/link'

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' }
]

export default function Layout({ children }) {
  return (
    <div className="site-wrapper">
      <Head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#12345a" />
      </Head>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label="Ksar Capital home">
            <img src="/brand/ksar-capital.svg" alt="Ksar Capital" className="brand-logo" />
          </Link>
          <nav className="site-nav" aria-label="Main navigation">
            <ul>
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li><Link href="/upload" className="nav-utility">Upload</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="site-main" id="main-content">{children}</main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} Ksar Capital. Technology consulting since 1998.</p>
          <nav aria-label="Social media">
            <a href="https://twitter.com/srossi5619" target="_blank" rel="noreferrer">X</a>
            <a href="https://www.linkedin.com/in/srossiitconsulting" target="_blank" rel="noreferrer">LinkedIn</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
