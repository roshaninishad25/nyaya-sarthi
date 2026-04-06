import React from 'react';
import { Shield, Book, List, CheckCircle } from 'lucide-react';

const Guidelines = () => {
  const steps = [
    { title: 'Draft Your Petition', desc: 'Secure the services of a registered legal practitioner to effectively draft your plaint or petition along with the necessary affidavits.' },
    { title: 'Prepare the Documents', desc: 'Gather your identity proofs (Aadhar, PAN), evidence (contracts, FIRs), and arrange copies for the respondent.' },
    { title: 'E-Filing or Physical Registry', desc: 'Use the official portal to e-File your case payload, or visit the court registry counter designated for your jurisdiction.' },
    { title: 'Payment of Court Fees', desc: 'Pay the mandatory court fees according to the Court Fees Act based on your case type.' },
    { title: 'Initial Scrutiny', desc: 'The court registry will verify your documents for formatting and jurisdictional correctness. Rectify any noted defects.' },
    { title: 'First Hearing (Admission)', desc: 'The judge will hear the initial arguments to decide if the case holds merit to be formally admitted.' },
    { title: 'Issuance of Notice', desc: 'If admitted, the court will formally summon the opposing party to appear and file their reply.' }
  ];

  return (
    <div className="animate-fade-in" style={{ padding: '2rem 0', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--accent-gold)', marginBottom: '1rem' }}>Guidelines on Filing a Case</h1>
        <p style={{ color: 'var(--text-main)', fontSize: '1.1rem' }}>Step-by-step instructions to register a legal case in the Indian Judiciary.</p>
      </div>

      <div style={{ position: 'relative', borderLeft: '2px solid var(--accent-blue)', marginLeft: '1rem', paddingLeft: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {steps.map((step, idx) => (
          <div key={idx} className="glass-panel" style={{ padding: '1.5rem', position: 'relative' }}>
            <div style={{ position: 'absolute', left: '-3.1rem', top: '1.5rem', width: '2rem', height: '2rem', borderRadius: '50%', background: 'var(--bg-color)', border: '2px solid var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-light)', fontWeight: 'bold' }}>
              {idx + 1}
            </div>
            <h3 style={{ color: 'var(--text-light)', marginBottom: '0.5rem', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle size={18} style={{ color: '#10b981' }} /> {step.title}
            </h3>
            <p style={{ color: 'var(--text-main)', lineHeight: '1.6' }}>{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Guidelines;
