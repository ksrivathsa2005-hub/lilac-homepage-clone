import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const faqs = [
    {
        question: "Do you take insurance?",
        answer: "I do not accept insurance directly, but I can provide a Superbill for you to submit to your insurance provider for potential reimbursement."
    },
    {
        question: "What are your rates?",
        answer: "My rate is $150 per 50-minute session. Sliding scale options are available on a limited basis."
    },
    {
        question: "Do you have any openings?",
        answer: "Yes, I am currently accepting new clients for both in-person and tele-health sessions."
    }
];

export default function FAQSection() {
    const [ref, isVisible] = useScrollReveal();
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section
            ref={ref}
            className={`section-padding reveal ${isVisible ? 'active' : ''}`}
            style={{ backgroundColor: 'var(--color-bg)' }}
            id="faqs"
        >
            <div className="container">
                <div className="grid-2-cols" style={{ alignItems: 'flex-start' }}>

                    <div className="image-wrapper">
                        <img
                            src="/images/specialty1.png"
                            alt="Calming nature"
                            className="arch-image"
                            style={{ height: '600px' }}
                        />
                    </div>

                    <div className="faq-content" style={{ paddingLeft: 'var(--spacing-md)' }}>
                        <h2 style={{ marginBottom: 'var(--spacing-md)' }}>FAQs</h2>

                        <div className="accordion">
                            {faqs.map((faq, index) => (
                                <div key={index} className="accordion-item">
                                    <button
                                        className="accordion-trigger"
                                        onClick={() => toggleAccordion(index)}
                                    >
                                        {faq.question}
                                        <span>{activeIndex === index ? '—' : '+'}</span>
                                    </button>
                                    <div className={`accordion-content ${activeIndex === index ? 'expanded' : ''}`}>
                                        <p>{faq.answer}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
