import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Hero() {
    const [ref, isVisible] = useScrollReveal();

    return (
        <section
            ref={ref}
            className={`hero section-padding reveal ${isVisible ? 'active' : ''}`}
        >
            <div className="container">
                <div className="grid-2-cols">

                    <div className="hero-image-wrapper" style={{ position: 'relative' }}>
                        <img
                            src="/images/hero.png"
                            alt="Lilacs in bloom"
                            className="arch-image"
                            style={{ width: '100%', height: '600px', objectFit: 'cover' }}
                        />
                    </div>

                    <div className="hero-content">
                        <h1 style={{ marginBottom: 'var(--spacing-md)', fontWeight: '400' }}>
                            Live your life<br />in full bloom
                        </h1>
                        <p style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.1rem', maxWidth: '400px' }}>
                            Holistic therapy and coaching for individuals ready to grow, heal, and thrive.
                        </p>
                        <a href="#contact" className="btn btn-primary">
                            Connect with me
                        </a>
                    </div>

                </div>
            </div>
        </section>
    )
}
