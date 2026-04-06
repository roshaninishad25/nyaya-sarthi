import React from 'react';
import { Gavel, ExternalLink, BookOpen, Clock } from 'lucide-react';

const announcements = [
  {
    id: 1,
    title: 'Supreme Court Revises Bail Protocols for Non-Violent Offenses',
    date: 'April 6, 2026',
    excerpt: 'The apex court has issued a new mandate reducing the mandatory waiting period for first-time offenders under specific federal statutes, effective immediately. Lower courts are instructed to clear the backlog accordingly.',
    articleLink: '#article-1',
    referenceCode: 'SC-2026/MD-44A'
  },
  {
    id: 2,
    title: 'Digital Admissibility Standards Updated (Cyber Act Amendment)',
    date: 'April 2, 2026',
    excerpt: 'Electronic evidence gathered via third-party cloud integrations must now carry a cryptographic hash signature verified independently. Refer to the attached law journal article for procedural breakdown.',
    articleLink: '#article-2',
    referenceCode: 'CYB-AMEND-8902'
  },
  {
    id: 3,
    title: 'Domestic Arbitration Guidelines During Recess',
    date: 'March 28, 2026',
    excerpt: 'Family courts are temporarily authorized to perform mandatory mediation remotely using the Nyaya Sarthi integrated video tools over the upcoming summer recess.',
    articleLink: '#article-3',
    referenceCode: 'FAM-MED-2026'
  }
];

const LatestJudgments = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '2rem 0', maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '2rem' }}>
        <Gavel size={40} style={{ color: 'var(--accent-gold)' }} />
        <div>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--text-light)' }}>Latest Judgments & Updates</h1>
          <p style={{ color: 'var(--text-main)', marginTop: '0.5rem' }}>Central bulletin for judicial precedents, announcements, and statutory references.</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {announcements.map((item) => (
          <article key={item.id} className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <h2 style={{ fontSize: '1.4rem', color: 'var(--accent-blue)', lineHeight: '1.4', flex: 1, paddingRight: '1rem' }}>
                {item.title}
              </h2>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.25rem', whiteSpace: 'nowrap' }}>
                <Clock size={14} /> {item.date}
              </span>
            </div>
            
            <p style={{ color: 'var(--text-main)', lineHeight: '1.7', fontSize: '1.05rem' }}>
              {item.excerpt}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
              <a href={item.articleLink} className="btn btn-secondary" onClick={(e) => e.preventDefault()} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                <BookOpen size={16} /> Read Law Article
              </a>
              <a href="#" className="btn btn-secondary" onClick={(e) => e.preventDefault()} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                <ExternalLink size={16} /> Ref: {item.referenceCode}
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default LatestJudgments;
