import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: "How do I request access to restricted criminal dockets?",
    answer: "Access to restricted and classified dockets must go through the administrative clearing chain. Use the 'Request Access' feature on the case docket page and it will be forwarded to the chief clerk for approval."
  },
  {
    question: "Is Nyaya Sarthi integrated with regional police databases?",
    answer: "Yes, our system synchronizes nightly with regional and national CRNs (Crime Report Numbers) to provide up-to-date statements and FIR copies directly on the platform."
  },
  {
    question: "How do I reset my secure authentication token?",
    answer: "Given the sensitive nature of judicial accounts, password resets cannot be done entirely online. You must contact IT support at extension 2101 or visit the administrative block to physically verify your identity."
  },
  {
    question: "Can I bookmark precedents for future offline viewing?",
    answer: "Currently, offline viewing is restricted to ensure secure access. However, you can 'Star' a precedent to pin it to your personal dashboard while connected to the secure judicial network."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faq-container animate-fade-in" style={{ padding: '2rem 0', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2.5rem', color: 'var(--accent-gold)', marginBottom: '1rem' }}>Frequently Asked Questions</h1>
      <p style={{ color: 'var(--text-main)', marginBottom: '3rem' }}>
        Common inquiries from the bench regarding the platform's usage.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index} 
              className="glass-panel" 
              style={{ overflow: 'hidden', transition: 'all 0.3s' }}
            >
              <button 
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                style={{
                  width: '100%',
                  padding: '1.5rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-light)',
                  fontSize: '1.1rem',
                  fontWeight: '500',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                {faq.question}
                {isOpen ? <ChevronUp size={20} className="text-gold" /> : <ChevronDown size={20} className="text-blue" />}
              </button>
              
              <div 
                style={{ 
                  padding: isOpen ? '0 1.5rem 1.5rem' : '0 1.5rem', 
                  maxHeight: isOpen ? '500px' : '0',
                  opacity: isOpen ? 1 : 0,
                  transition: 'all 0.3s ease',
                  color: 'var(--text-main)',
                  lineHeight: '1.6'
                }}
              >
                {faq.answer}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
};

export default FAQ;
