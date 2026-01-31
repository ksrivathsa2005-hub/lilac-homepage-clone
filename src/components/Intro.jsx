import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Intro() {
    const [ref, isVisible] = useScrollReveal();

    return (
        <section
            ref={ref}
            className={`intro section-padding reveal ${isVisible ? 'active' : ''}`}
            style={{ backgroundColor: 'white' }}
        >
            <div className="container">
                <div className="grid-2-cols">

                    <div className="intro-content" style={{ paddingRight: 'var(--spacing-md)' }}>
                        <h2 style={{ marginBottom: 'var(--spacing-md)', fontSize: '2.5rem', fontWeight: '400' }}>
                            Healing is not a destination,<br />it's a journey.
                        </h2>
                        <p style={{ marginBottom: 'var(--spacing-md)', fontSize: '1rem' }}>
                            I believe that every individual has the capacity to heal and grow. My approach is grounded in empathy, backed by science, and tailored to your unique journey.
                        </p>
                        <p style={{ marginBottom: 'var(--spacing-md)', fontSize: '1rem' }}>
                            Whether you are struggling with anxiety, depression, or simply feeling stuck, I am here to support you in finding your path forward.
                        </p>
                        <a href="#about" className="btn btn-primary" style={{ marginTop: 'var(--spacing-sm)' }}>
                            More about me
                        </a>
                    </div>

                    <div className="intro-image-wrapper">
                        <img
                            src="/images/portrait.png"
                            alt="Portrait of therapist"
                            className="arch-image"
                            style={{ width: '100%', height: '500px', objectPosition: 'top' }}
                        />
                    </div>

                </div>
            </div>
        </section>
    )
}
