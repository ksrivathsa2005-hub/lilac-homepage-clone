import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Specialties() {
    const [ref, isVisible] = useScrollReveal();

    const specialties = [
        {
            title: "Self-Esteem",
            description: "Building a healthier relationship with yourself.",
            image: "/images/specialty1.png"
        },
        {
            title: "Relationships",
            description: "Navigating connection and communication.",
            image: "/images/specialty2.png"
        },
        {
            title: "Burnout",
            description: "Finding balance and restoring energy.",
            image: "/images/specialty3.png"
        }
    ];

    return (
        <section
            ref={ref}
            className={`specialties section-padding reveal ${isVisible ? 'active' : ''}`}
        >
            <div className="container">
                <div className="text-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <h2 style={{ fontWeight: '400' }}>My Specialties</h2>
                </div>

                <div className="specialties-grid">
                    {specialties.map((item, index) => (
                        <div key={index} className="specialty-card text-center">
                            <div
                                className="image-wrapper"
                                style={{
                                    width: '250px',
                                    height: '250px',
                                    margin: '0 auto var(--spacing-md) auto',
                                    overflow: 'hidden',
                                    borderRadius: '50%'
                                }}
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                            <h3 style={{ marginBottom: 'var(--spacing-sm)', fontSize: '1.5rem', fontWeight: '400' }}>{item.title}</h3>
                            <p>{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
