import React from 'react';
import { ArrowRight, BookOpen, Scale, Clock, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = ({ userRole }) => {
  return (
    <div className="home-container animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Empowering the <span className="text-gold">Judiciary</span></h1>
          <p className="hero-subtitle">
            Nyaya Sarthi provides a seamless, secure, and intelligent platform for 
            judges to access, review, and manage cases with precision.
          </p>
          <div className="hero-actions">
            <Link to="/category/criminal" className="btn btn-primary btn-lg">Browse Cases <ArrowRight size={18} className="ml-2" /></Link>
            <Link to="/about" className="btn btn-secondary btn-lg">Learn More</Link>
          </div>
        </div>
        <div className="hero-visual glass-panel scale-icon-wrapper">
          <Scale size={120} className="text-gold glow" />
        </div>
      </section>

      {/* Stats/Quick Info */}
      <section className="stats-section">
        {userRole === 'judge' ? (
          <Link to="/latest-judgments" className="stat-card glass-panel" style={{ textDecoration: 'none', color: 'inherit' }}>
            <Clock size={32} className="text-blue mb-2" />
            <h3>Latest Judgments/Orders</h3>
            <p>Review your freshly published decrees and active orders.</p>
          </Link>
        ) : (
          <Link to="/guidelines" className="stat-card glass-panel" style={{ textDecoration: 'none', color: 'inherit' }}>
            <Clock size={32} className="text-blue mb-2" />
            <h3>Guidelines on Filing</h3>
            <p>Step-wise guidelines on how to officially register a case.</p>
          </Link>
        )}
        
        {userRole === 'judge' ? (
          <Link to="/upload" className="stat-card glass-panel" style={{ textDecoration: 'none', color: 'inherit' }}>
            <ShieldCheck size={32} className="text-gold mb-2" />
            <h3>Upload Cases (file,text,pdfs)</h3>
            <p>Add new dockets directly into the confidential system.</p>
          </Link>
        ) : (
          <Link to="/judges" className="stat-card glass-panel" style={{ textDecoration: 'none', color: 'inherit' }}>
            <ShieldCheck size={32} className="text-gold mb-2" />
            <h3>About Judges</h3>
            <p>Discover details about prominent judges and their popular cases.</p>
          </Link>
        )}

        {userRole === 'judge' ? (
          <Link to="/dashboard" className="stat-card glass-panel" style={{ textDecoration: 'none', color: 'inherit' }}>
            <BookOpen size={32} className="text-blue mb-2" />
            <h3>My Dashboard</h3>
            <p>Access your personal judicial desk and review pending workflows.</p>
          </Link>
        ) : (
          <Link to="/constitution" className="stat-card glass-panel" style={{ textDecoration: 'none', color: 'inherit' }}>
            <BookOpen size={32} className="text-blue mb-2" />
            <h3>About Constitution & Laws</h3>
            <p>Important foundational knowledge regarding court laws and rights.</p>
          </Link>
        )}
      </section>

      {/* Featured Insight or Recent Updates */}
      <section className="recent-updates glass-panel mt-4">
        <h2>Jurisprudence Highlights</h2>
        <div className="update-list">
          <div className="update-item">
            <span className="badge badge-criminal">Criminal Law</span>
            <div className="update-content">
              <h4>Supreme Court Directive on Bail Protocols</h4>
              <p>Updated guidelines effective next term regarding expedited bail hearings in non-violent offenses.</p>
            </div>
            <span className="update-date">Today</span>
          </div>
          <div className="update-item">
            <span className="badge badge-domestic">Domestic Law</span>
            <div className="update-content">
              <h4>Family Court Digital Filing Integration</h4>
              <p>New e-filing mandate implemented for all divorce and custody settlements.</p>
            </div>
            <span className="update-date">Yesterday</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
