export default function Footer() {
    return (
        <footer className="footer" style={{ padding: 'var(--spacing-lg) 0', borderTop: '1px solid #e0dfdc' }}>
            <div className="container">
                <div className="footer-grid">

                    <div className="footer-col">
                        <h4 style={{ marginBottom: 'var(--spacing-sm)', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.9rem' }}>Contact</h4>
                        <p>123 Lilac Lane</p>
                        <p>San Francisco, CA 94110</p>
                        <p><a href="mailto:hello@lilac.com">hello@lilac.com</a></p>
                        <p>(555) 123-4567</p>
                    </div>

                    <div className="footer-col">
                        <h4 style={{ marginBottom: 'var(--spacing-sm)', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.9rem' }}>Hours</h4>
                        <p>Mon - Fri: 9am - 5pm</p>
                        <p>Sat: 10am - 2pm</p>
                        <p>Sun: Closed</p>
                    </div>

                    <div className="footer-col">
                        <h4 style={{ marginBottom: 'var(--spacing-sm)', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.9rem' }}>Social</h4>
                        <p><a href="#">Instagram</a></p>
                        <p><a href="#">Twitter</a></p>
                        <p><a href="#">Facebook</a></p>
                    </div>

                </div>

                <div className="text-center" style={{ marginTop: 'var(--spacing-lg)', fontSize: '0.9rem', opacity: 0.7 }}>
                    <p>&copy; {new Date().getFullYear()} Lilac Therapy. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
