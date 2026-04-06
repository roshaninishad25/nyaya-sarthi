import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { FileText, Filter, Calendar } from 'lucide-react';
import './Category.css';

const dummyCases = {
  criminal: [
    { id: 'CR-2023-089', title: 'State v. Sharma', status: 'Pending', date: '2023-10-15', severity: 'High' },
    { id: 'CR-2023-142', title: 'State v. Verma', status: 'Closed', date: '2023-09-02', severity: 'Medium' },
    { id: 'CR-2024-005', title: 'Union v. XYZ Corp', status: 'In Trial', date: '2024-01-20', severity: 'High' },
  ],
  domestic: [
    { id: 'DM-2024-112', title: 'Raj v. Priya', status: 'Mediation', date: '2024-02-10', type: 'Divorce' },
    { id: 'DM-2023-556', title: 'Mehta Custody Hearing', status: 'Closed', date: '2023-11-28', type: 'Custody' },
  ],
  other: [
    { id: 'CV-2024-022', title: 'Tech Ltd. Dispute', status: 'Pending', date: '2024-03-01', type: 'Corporate' },
    { id: 'TX-2023-889', title: 'Audit Appeal 2023', status: 'Review', date: '2023-12-15', type: 'Tax' },
  ],
  inprogress: [
    { id: 'IP-2024-001', title: 'State v. Rao', status: 'In Progress', date: '2024-04-01', severity: 'High' }
  ],
  pending: [
    { id: 'PD-2024-002', title: 'Union v. Tech', status: 'Pending', date: '2024-03-15', severity: 'Medium' }
  ],
  adjourned: [
    { id: 'AD-2024-003', title: 'Singh v. Singh', status: 'Adjourned', date: '2024-02-20', type: 'Divorce' }
  ],
  'hearing-set': [
    { id: 'HS-2024-004', title: 'Corp v. Govt', status: 'Hearing Set', date: '2024-05-10', type: 'Corporate' }
  ],
  'evidence-evaluation': [
    { id: 'EE-2024-005', title: 'State v. Kumar', status: 'Evidence Eval', date: '2024-04-05', severity: 'High' }
  ]
};

const getCategoryTitle = (type) => {
  switch(type) {
    case 'criminal': return 'Criminal Division';
    case 'domestic': return 'Domestic/Family Court';
    case 'civil-appeal': return 'Civil Appeal';
    case 'taxation': return 'Taxation';
    case 'criminal-appeal': return 'Criminal Appeal';
    case 'family': return 'Family Court';
    case 'corporate': return 'Corporate';
    case 'commercial': return 'Commercial';
    case 'consumer-dispute': return 'Consumer Dispute';
    case 'bail-detention': return 'Bail / Detention';
    case 'domestic-violence': return 'Domestic Violence';
    case 'child-custody-safety': return 'Child Custody & Safety';
    case 'property-dispute': return 'Property Dispute';
    case 'service-law': return 'Service Law';
    case 'constitutional-rights': return 'Constitutional Rights';
    case 'inprogress': return 'In Progress Cases';
    case 'pending': return 'Pending Cases';
    case 'adjourned': return 'Adjourned Cases';
    case 'hearing-set': return 'Hearing Set';
    case 'evidence-evaluation': return 'Evidence Evaluation';
    default: return 'General / Other Cases';
  }
};

const Category = () => {
  const { type } = useParams();
  
  // Safe fallback if no records exist for category
  const cases = dummyCases[type] || dummyCases['other'];

  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [docketSearch, setDocketSearch] = useState('');

  const visibleCases = cases.filter(c => {
    const matchStatus = statusFilter === 'All' || c.status.toLowerCase().includes(statusFilter.toLowerCase());
    const matchDate = !dateFilter || c.date >= dateFilter; // simple range approximation or exact match
    const matchDocket = !docketSearch || c.id.toLowerCase().includes(docketSearch.toLowerCase()) || c.title.toLowerCase().includes(docketSearch.toLowerCase());
    return matchStatus && matchDate && matchDocket;
  });

  return (
    <div className="category-container animate-fade-in">
      <div className="category-header">
        <div>
          <h1 className="category-title">{getCategoryTitle(type)}</h1>
          <p className="category-subtitle">Showing recent cases and active dockets.</p>
        </div>
        <div className="category-filters" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <input 
            type="text" 
            placeholder="Search Docket / Title..." 
            value={docketSearch} 
            onChange={(e) => setDocketSearch(e.target.value)}
            className="input-base"
            style={{ minWidth: '180px' }}
          />
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-base"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="In Trial">In Trial</option>
            <option value="Closed">Closed</option>
            <option value="Adjourned">Adjourned</option>
          </select>
          <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.05)', padding: '0 0.5rem', borderRadius: '8px' }}>
            <Calendar size={16} className="text-main mr-2" style={{ marginLeft: '0.5rem' }}/>
            <input 
              type="date" 
              value={dateFilter} 
              onChange={(e) => setDateFilter(e.target.value)}
              className="input-base"
              style={{ background: 'transparent', border: 'none', outline: 'none' }}
            />
          </div>
        </div>
      </div>

      <div className="case-grid">
        {visibleCases.length === 0 ? (
          <p style={{ color: 'var(--text-main)' }}>No cases match the selected filters.</p>
        ) : (
          visibleCases.map((c) => (
          <div key={c.id} className="case-card glass-panel">
            <div className="case-card-header">
              <span className="case-id"><FileText size={14} className="mr-1"/> {c.id}</span>
              <span className={`status-badge status-${c.status.toLowerCase().replace(' ','-')}`}>
                {c.status}
              </span>
            </div>
            <h3 className="case-title">{c.title}</h3>
            <div className="case-meta">
              <span>Date: {c.date}</span>
              {c.severity && <span className="meta-divider">•</span>}
              {c.severity && <span>Severity: <strong className={c.severity === 'High' ? 'text-red' : ''}>{c.severity}</strong></span>}
              {c.type && <span className="meta-divider">•</span>}
              {c.type && <span>Type: {c.type}</span>}
            </div>
            <div className="case-actions">
              <button className="btn btn-primary w-full">View Docket</button>
            </div>
          </div>
        ))
        )}
      </div>
    </div>
  );
};

export default Category;
