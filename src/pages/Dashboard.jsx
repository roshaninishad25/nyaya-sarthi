import React from 'react';
import { Upload, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = ({ profileData }) => {
  return (
    <div className="category-container animate-fade-in" style={{ padding: '2rem 0', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
        <div>
          <h1 style={{ fontSize: '3rem', color: 'var(--accent-gold)', marginBottom: '0.5rem' }}>
            {profileData?.name || 'Judicial Dashboard'}
          </h1>
          <p style={{ color: 'var(--text-main)', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Briefcase size={18} /> {profileData?.location || 'Secure Sector'}
          </p>
        </div>
      </div>

      <Link to="/upload" style={{ textDecoration: 'none' }}>
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', borderStyle: 'dashed', borderWidth: '2px', borderColor: 'var(--border-color)', marginBottom: '2rem', transition: 'all 0.2s' }}>
          <Upload size={48} style={{ margin: '0 auto 1rem', color: 'var(--accent-blue)' }} />
          <h2 style={{ marginBottom: '1rem', color: 'var(--text-light)' }}>Upload Cases & Documents</h2>
          <p style={{ color: 'var(--text-main)' }}>
            Jump to the secure vault to upload files, raw text, or PDFs directly.
          </p>
        </div>
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
          <h3 style={{ fontSize: '3rem', color: 'var(--error)', marginBottom: '0.5rem' }}>{profileData?.casesPending || 0}</h3>
          <p style={{ color: 'var(--text-main)', fontWeight: '600' }}>Active Pending Cases</p>
        </div>
        <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
          <h3 style={{ fontSize: '3rem', color: '#10b981', marginBottom: '0.5rem' }}>{profileData?.casesSolved || 0}</h3>
          <p style={{ color: 'var(--text-main)', fontWeight: '600' }}>Cases Resolved / Dismissed</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
