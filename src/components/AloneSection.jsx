import { useScrollReveal } from '../hooks/useScrollReveal';

export default function AloneSection() {
    const [ref, isVisible] = useScrollReveal();

    return (
        <section
            ref={ref}
            className={`section-padding reveal ${isVisible ? 'active' : ''}`}
            style={{ backgroundColor: 'var(--color-lavender)' }}
        >
            <div className="container">
                <div className="grid-2-cols">
                    <div className="image-wrapper">
                        <img
                            src="/images/specialty2.png"
                            alt="Woman seeking support"
                            style={{ width: '100%', height: '600px', objectFit: 'cover' }}
                        />
                    </div>

                    <div className="content" style={{ paddingLeft: 'var(--spacing-md)' }}>
                        <h2 style={{ marginBottom: 'var(--spacing-md)', fontSize: '2.5rem' }}>
                            You don’t have to do this all alone.
                        </h2>
                        <p style={{ marginBottom: 'var(--spacing-sm)', fontSize: '1.1rem', fontWeight: '500' }}>
                            If you are facing any of these, there’s hope:
                        </p>

                        <ul className="custom-list" style={{ marginBottom: 'var(--spacing-md)' }}>
                            <li>Persistent feelings of sadness or hopelessness</li>
                            <li>Trouble focusing or making decisions</li>
                            <li>Difficulty maintaining relationships</li>
                            <li>Feeling constantly exhausted or unmotivated</li>
                            <li>A pervasive sense of being overwhelmed</li>
                        </ul>

                        <p style={{ marginBottom: 'var(--spacing-md)' }}>
                            With empathy and guidance, we'll work together to navigate the challenges life throws your way.
                        </p>

                        <a href="#contact" className="btn btn-primary">
                            Work with me
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
