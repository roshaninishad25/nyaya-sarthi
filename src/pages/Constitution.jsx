import React from 'react';
import { BookOpen, Shield, Flag, CheckSquare } from 'lucide-react';

const articles = [
  {
    icon: <Shield size={24} />,
    title: 'Article 14: Equality Before Law',
    desc: 'The State shall not deny any person equality before the law or equal protection of the laws within the territory of India.'
  },
  {
    icon: <Flag size={24} />,
    title: 'Article 19: Freedoms & Rights',
    desc: 'Guarantees six civil freedoms to citizens, including freedom of speech and expression, peaceful assembly, and practicing any profession.'
  },
  {
    icon: <BookOpen size={24} />,
    title: 'Article 21: Life and Personal Liberty',
    desc: '"No person shall be deprived of his life or personal liberty except according to procedure established by law." Interpreted to include Right to Privacy and speedy trial.'
  },
  {
    icon: <CheckSquare size={24} />,
    title: 'Article 32: Constitutional Remedies',
    desc: 'Considered the "heart and soul" of the Constitution, it grants the right to move the Supreme Court directly for the enforcement of Fundamental Rights.'
  }
];

const Constitution = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '2rem 0', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--accent-gold)', marginBottom: '1rem' }}>Know Your Constitution</h1>
        <p style={{ color: 'var(--text-main)', fontSize: '1.1rem' }}>Important foundational knowledge regarding court laws, fundamental rights, and civic duties every general user should know.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {articles.map((art, idx) => (
          <div key={idx} className="glass-panel" style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
            <div style={{ background: 'rgba(212, 175, 55, 0.1)', color: 'var(--accent-gold)', padding: '1rem', borderRadius: '12px' }}>
              {art.icon}
            </div>
            <div>
              <h2 style={{ fontSize: '1.4rem', color: 'var(--text-light)', marginBottom: '0.5rem' }}>{art.title}</h2>
              <p style={{ color: 'var(--text-main)', lineHeight: '1.6', fontSize: '1.05rem' }}>{art.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-panel" style={{ mt: '3rem', padding: '2rem', borderTop: '3px solid var(--accent-blue)', marginTop: '3rem' }}>
        <h3 style={{ fontSize: '1.3rem', color: 'var(--text-light)', marginBottom: '1rem' }}>Basic Legal Terminology for Citizens</h3>
        <ul style={{ color: 'var(--text-main)', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <li><strong>FIR (First Information Report):</strong> A written document prepared by police when they receive information about a cognizable offense.</li>
          <li><strong>Bail:</strong> Temporary release of an accused person awaiting trial, sometimes on condition that a sum of money be lodged.</li>
          <li><strong>Writ Petition:</strong> A formal written order issued by a court enforcing a fundamental right (e.g., Habeas Corpus).</li>
        </ul>
      </div>
    </div>
  );
};

export default Constitution;
