export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="container flex items-center justify-between" style={{ padding: '20px 20px' }}>
                <div className="logo">
                    <a href="/" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: '500', letterSpacing: '0.1em' }}>
                        LILAC
                    </a>
                </div>
                <div className="nav-links">
                    <ul className="flex gap-4" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                        <li><a href="#blog" className="nav-link">Blog</a></li>
                        <li><a href="#contact" className="nav-link">Contact</a></li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}
