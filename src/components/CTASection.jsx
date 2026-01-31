import { useScrollReveal } from '../hooks/useScrollReveal';

export default function CTASection() {
    const [ref, isVisible] = useScrollReveal();

    return (
        <section
            ref={ref}
            className={`section-padding reveal ${isVisible ? 'active' : ''}`}
            style={{ backgroundColor: 'var(--color-olive)', color: 'var(--color-white)' }}
        >
            <div className="container text-center">
                <h3 style={{ fontSize: '2rem', marginBottom: 'var(--spacing-sm)', color: 'var(--color-white)' }}>
                    Get started today.
                </h3>
                <p style={{ maxWidth: '600px', margin: '0 auto var(--spacing-md) auto', fontSize: '1.2rem' }}>
                    Ready to take the first step towards a happier, healthier you?
                    Contact me to book your first session. I look forward to starting this therapeutic journey with you.
                </p>
                <a href="#contact" className="btn btn-outline-white">
                    Get in touch
                </a>
            </div>
        </section>
    );
}
