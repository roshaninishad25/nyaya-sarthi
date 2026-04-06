import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, User, X } from 'lucide-react';
import AuthModal from './AuthModal';
import './Navbar.css';

const Navbar = ({ userRole, setUserRole, isLoggedIn, setIsLoggedIn, onLogout }) => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // In a real app we would navigate to a search page or filter
      console.log('Searching for:', searchQuery);
    }
  };

  const openAuth = (mode) => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  return (
    <>
      <nav className="navbar glass-panel">
        <div className="navbar-container">
          <Link to="/" className="navbar-logo">
            <span className="logo-icon">⚖️</span>
            Nyaya Sarthi
          </Link>

          <form className="search-bar" onSubmit={handleSearch}>
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search cases, citations, rules..." 
              className="input-base search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          <div className="navbar-links">
            <div className="dropdown">
              <button className="nav-link dropdown-toggle">Categories</button>
              <div className="dropdown-menu glass-panel">
                {userRole === 'public' ? (
                  <>
                    <Link to="/category/civil-appeal" className="dropdown-item">Civil Appeal</Link>
                    <Link to="/category/taxation" className="dropdown-item">Taxation</Link>
                    <Link to="/category/criminal-appeal" className="dropdown-item">Criminal Appeal</Link>
                    <Link to="/category/family" className="dropdown-item">Family</Link>
                    <Link to="/category/corporate" className="dropdown-item">Corporate</Link>
                    <Link to="/category/commercial" className="dropdown-item">Commercial</Link>
                    <Link to="/category/consumer-dispute" className="dropdown-item">Consumer Dispute</Link>
                    <Link to="/category/bail-detention" className="dropdown-item">Bail/Detention</Link>
                    <Link to="/category/domestic-violence" className="dropdown-item">Domestic Violence</Link>
                    <Link to="/category/child-custody-safety" className="dropdown-item">Child Custody/Safety</Link>
                    <Link to="/category/property-dispute" className="dropdown-item">Property Dispute</Link>
                    <Link to="/category/service-law" className="dropdown-item">Service Law</Link>
                    <Link to="/category/constitutional-rights" className="dropdown-item">Constitutional Rights</Link>
                  </>
                ) : (
                  <>
                    <Link to="/category/inprogress" className="dropdown-item">In Progress</Link>
                    <Link to="/category/pending" className="dropdown-item">Pending</Link>
                    <Link to="/category/adjourned" className="dropdown-item">Adjourned</Link>
                    <Link to="/category/hearing-set" className="dropdown-item">Hearing Set</Link>
                    <Link to="/category/evidence-evaluation" className="dropdown-item">Evidence Evaluation</Link>
                  </>
                )}
              </div>
            </div>
            <Link to="/about" className="nav-link">About Us</Link>
            <Link to="/faq" className="nav-link">FAQ</Link>
          </div>

          <div className="navbar-actions">
                      {isLoggedIn ? (
              <>
                <Link to="/profile" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <User size={18} /> My Profile
                </Link>
                <button className="btn btn-secondary" onClick={() => { localStorage.removeItem('nyaya_current_user'); setIsLoggedIn(false); setUserRole('public'); }}>Log Out</button>
              </>
            ) : (
              <>
                <button className="btn btn-secondary" onClick={() => openAuth('login')}>Log In</button>
                <button className="btn btn-primary" onClick={() => openAuth('signup')}>Sign Up</button>
              </>
            )}
          </div>
        </div>
      </nav>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        initialMode={authMode} 
        onLogin={(role) => {
          if(role) setUserRole(role);
          setIsLoggedIn(true);
          setIsAuthModalOpen(false);
        }}
      />
    </>
  );
};

export default Navbar;
