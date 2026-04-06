import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Category from './pages/Category';
import About from './pages/About';
import FAQ from './pages/FAQ';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import UploadPage from './pages/UploadPage';
import LatestJudgments from './pages/LatestJudgments';
import Guidelines from './pages/Guidelines';
import Judges from './pages/Judges';
import Constitution from './pages/Constitution';

function App() {
  const [userRole, setUserRole] = useState('public');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Honorable D. Sharma',
    phone: '+91 98765 43210',
    location: 'District Court, New Delhi',
    casesSolved: '342',
    casesPending: '85',
    casesAdjourned: '12',
    casesInTrial: '20',
    bio: 'Presiding over complex criminal and constitutional litigations since 2012.'
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('nyaya_current_user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setUserRole(user.role);
      setIsLoggedIn(true);
      if (user.name) {
        setProfileData(prev => ({ ...prev, name: user.name }));
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('nyaya_current_user');
    setIsLoggedIn(false);
    setUserRole('public');
  };

  return (
    <Router>
      <div className="app-container">
        <Navbar userRole={userRole} setUserRole={setUserRole} isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} onLogout={handleLogout} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home userRole={userRole} />} />
            <Route path="/category/:type" element={<Category />} />
            <Route path="/about" element={<About />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/dashboard" element={<Dashboard profileData={profileData} />} />
            <Route path="/profile" element={<Profile profileData={profileData} setProfileData={setProfileData} setIsLoggedIn={setIsLoggedIn} userRole={userRole} onLogout={handleLogout} />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/latest-judgments" element={<LatestJudgments />} />
            <Route path="/guidelines" element={<Guidelines />} />
            <Route path="/judges" element={<Judges />} />
            <Route path="/constitution" element={<Constitution />} />
          </Routes>
        </main>
        
        <footer style={{
          textAlign: 'center',
          padding: '2rem',
          borderTop: '1px solid var(--border-color)',
          marginTop: 'auto',
          color: 'var(--text-main)',
          fontSize: '0.9rem'
        }}>
          &copy; {new Date().getFullYear()} Nyaya Sarthi Judicial Platform. Strictly Confidential.
        </footer>
      </div>
    </Router>
  );
}

export default App;
