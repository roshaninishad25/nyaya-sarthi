import React from 'react';
import { Shield, Users, Globe } from 'lucide-react';

const About = () => {
  return (
    <div className="about-container animate-fade-in" style={{ padding: '2rem 0', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '3rem', color: 'var(--accent-gold)', marginBottom: '1.5rem', textAlign: 'center' }}>
        About Nyaya Sarthi
      </h1>
      
      <div className="glass-panel" style={{ padding: '3rem', marginBottom: '3rem' }}>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
          Nyaya Sarthi (translating to "Charioteer of Justice") is a dedicated platform built exclusively to support the honorable judges of the judiciary system.
          Our mission is to streamline complex legal records, promote swift justice, and facilitate a secure, centralized view for case dockets.
        </p>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
          We recognize the immense burden of the judicial process. By digitizing categorized dockets—from Criminal to Domestic disputes—we remove bureaucratic friction, ensuring judges spend their time evaluating merits rather than procuring files.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
        <div style={{ textAlign: 'center' }}>
          <Shield size={48} style={{ color: 'var(--accent-gold)', margin: '0 auto 1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Bank-Grade Security</h3>
          <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>End-to-end encryption to guarantee case confidentiality.</p>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Users size={48} style={{ color: 'var(--accent-blue)', margin: '0 auto 1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Judicial Network</h3>
          <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>A closed ecosystem for seamless data flow among officials.</p>
        </div>
        <div style={{ textAlign: 'center' }}>
          <Globe size={48} style={{ color: 'var(--accent-gold)', margin: '0 auto 1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>Unified Portal</h3>
          <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>One app to access multi-jurisdictional precedents.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
