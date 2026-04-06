import React from 'react';
import { Scale, Milestone, User } from 'lucide-react';

const judgesData = [
  {
    id: 1,
    name: 'Justice H.R. Khanna',
    bio: 'Renowned for his courageous lone dissent during the Indian Emergency (1975–1977).',
    case: 'ADM Jabalpur v. Shivkant Shukla (1976)'
  },
  {
    id: 2,
    name: 'Justice P.N. Bhagwati',
    bio: 'Pioneered Public Interest Litigation (PIL) and expanded human rights interpretations.',
    case: 'Maneka Gandhi v. Union of India (1978)'
  },
  {
    id: 3,
    name: 'Chief Justice D.Y. Chandrachud',
    bio: 'Current and prominent former CJI known for progressive stances on individual liberties.',
    case: 'Justice K.S. Puttaswamy (Right to Privacy)'
  },
  {
    id: 4,
    name: 'Justice J.S. Verma',
    bio: 'Champion of gender justice and institutional accountability in India.',
    case: 'Vishaka v. State of Rajasthan (1997)'
  },
  {
    id: 5,
    name: 'Chief Justice S.M. Sikri',
    bio: 'Led the historic 13-judge bench that cemented constitutional supremacy.',
    case: 'Kesavananda Bharati (Basic Structure Doctrine)'
  },
  {
    id: 6,
    name: 'Justice H.J. Kania',
    bio: 'The very first Chief Justice of independent India laying early foundational laws.',
    case: 'A.K. Gopalan v. State of Madras (1950)'
  },
  {
    id: 7,
    name: 'Justice B.R. Gavai',
    bio: 'Eminent judge presiding over significant contemporary civic and economic policies.',
    case: 'Demonetisation Validity & Anti-Bulldozer Guidelines'
  },
  {
    id: 8,
    name: 'Justice B.P. Jeevan Reddy',
    bio: 'Authored landmark judgments defining affirmative action and administrative fairness.',
    case: 'Indra Sawhney (Mandal Commission)'
  },
  {
    id: 9,
    name: 'Chief Justice Dipak Misra',
    bio: 'Authored multiple transformative civil rights verdicts during his tenure.',
    case: 'Navtej Singh Johar (Section 377 Revocation)'
  },
  {
    id: 10,
    name: 'Justice Indu Malhotra',
    bio: 'Groundbreaking female judge known for nuanced judgments on personal liberty.',
    case: 'Joseph Shine v. Union of India (Adultery)'
  }
];

const Judges = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '2rem 0', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--accent-gold)', marginBottom: '1rem' }}>Eminent Indian Jurists</h1>
        <p style={{ color: 'var(--text-main)', fontSize: '1.1rem' }}>
          Discover minimum 10 prominent judges who shaped the constitutional landscape of India along with their landmark cases.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {judgesData.map((judge) => (
          <div key={judge.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
              <div style={{ width: '3rem', height: '3rem', borderRadius: '50%', background: 'rgba(212, 175, 55, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={24} style={{ color: 'var(--accent-gold)' }} />
              </div>
              <h2 style={{ fontSize: '1.2rem', color: 'var(--text-light)' }}>{judge.name}</h2>
            </div>
            
            <p style={{ color: 'var(--text-main)', fontSize: '0.95rem', lineHeight: '1.5', flex: 1 }}>
              {judge.bio}
            </p>

            <div style={{ marginTop: 'auto', background: 'rgba(255, 255, 255, 0.03)', padding: '1rem', borderRadius: '8px', borderLeft: '3px solid var(--accent-blue)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-main)', marginBottom: '0.3rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <Scale size={14} /> Landmark Ruling
              </span>
              <span style={{ fontSize: '1rem', color: 'var(--accent-blue)', fontWeight: '600' }}>
                {judge.case}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Judges;
