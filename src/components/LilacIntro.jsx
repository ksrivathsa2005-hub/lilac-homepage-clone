import { useScrollReveal } from '../hooks/useScrollReveal';

export default function LilacIntro() {
    const [ref, isVisible] = useScrollReveal();

    return (
        <section
            ref={ref}
            className={`section-padding reveal ${isVisible ? 'active' : ''}`}
            style={{ backgroundColor: 'var(--color-tan)' }}
        >
            <div className="container">
                <div className="grid-2-cols" style={{ alignItems: 'flex-start' }}>

                    <div className="content" style={{ paddingRight: 'var(--spacing-md)', paddingTop: 'var(--spacing-lg)' }}>
                        <h2 style={{ marginBottom: 'var(--spacing-md)' }}>Hi, I’m Lilac.</h2>
                        <p style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.1rem' }}>
                            I'm committed to providing a safe and supportive environment where we can explore your thoughts, feelings, and behaviors. With empathy and guidance, we'll work together to navigate the challenges life throws your way.
                        </p>
                        <a href="#contact" className="btn btn-primary">
                            Let's chat
                        </a>
                    </div>

                    <div className="collage-wrapper" style={{ position: 'relative', height: '600px' }}>
                        {/* Main Portrait */}
                        <img
                            src="/images/portrait.png"
                            alt="Lilac Portrait"
                            style={{
                                width: '80%',
                                height: '85%',
                                objectFit: 'cover',
                                position: 'absolute',
                                top: 0,
                                right: 0
                            }}
                        />
                        {/* Overlap Image */}
                        <div
                            style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                width: '40%',
                                aspectRatio: '1',
                                overflow: 'hidden',
                                borderRadius: '50%'
                            }}
                        >
                            <img
                                src="/images/hero.png"
                                alt="Detail"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
