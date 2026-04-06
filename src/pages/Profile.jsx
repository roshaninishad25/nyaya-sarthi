import React from 'react';
import { User, MapPin, Phone, Briefcase, FileText, CheckCircle, ArrowLeft, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = ({ profileData, setProfileData, setIsLoggedIn, userRole }) => {
  const navigate = useNavigate();

  const handleChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    alert("Profile Updates Saved Securely.");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <div className="profile-container animate-fade-in" style={{ padding: '2rem 0', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2.5rem', color: 'var(--accent-gold)', marginBottom: '2rem' }}>
        {userRole === 'judge' ? 'Judicial Profile Dashboard' : 'My Public Profile'}
      </h1>
      
      <form className="glass-panel" style={{ padding: '2.5rem' }} onSubmit={handleSave}>
        
        <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1.5rem', color: 'var(--text-light)' }}>
          Basic Personal Details
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>Full Name</label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <User size={18} style={{ position: 'absolute', left: '1rem', color: 'var(--text-main)' }}/>
              <input type="text" name="name" value={profileData.name} onChange={handleChange} className="input-base w-full" style={{ paddingLeft: '2.8rem' }} />
            </div>
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>Phone Number</label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Phone size={18} style={{ position: 'absolute', left: '1rem', color: 'var(--text-main)' }}/>
              <input type="tel" name="phone" value={profileData.phone} onChange={handleChange} className="input-base w-full" style={{ paddingLeft: '2.8rem' }} />
            </div>
          </div>

          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>Primary Location / Court</label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <MapPin size={18} style={{ position: 'absolute', left: '1rem', color: 'var(--text-main)' }}/>
              <input type="text" name="location" value={profileData.location} onChange={handleChange} className="input-base w-full" style={{ paddingLeft: '2.8rem' }} />
            </div>
          </div>
          
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>
              {userRole === 'judge' ? 'Judicial Bio / Other Input' : 'About Me / Other Details'}
            </label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-start' }}>
              <Briefcase size={18} style={{ position: 'absolute', left: '1rem', top: '0.7rem', color: 'var(--text-main)' }}/>
              <textarea name="bio" value={profileData.bio} onChange={handleChange} className="input-base w-full" style={{ paddingLeft: '2.8rem', minHeight: '100px', resize: 'vertical' }} />
            </div>
          </div>
        </div>

        {userRole === 'judge' && (
          <>
            <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '1.5rem', marginTop: '2rem', color: 'var(--text-light)' }}>
              Case Analytics Log
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>Cases Solved / Dismissed</label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <CheckCircle size={18} style={{ position: 'absolute', left: '1rem', color: 'var(--accent-gold)' }}/>
                  <input type="number" name="casesSolved" value={profileData.casesSolved} onChange={handleChange} className="input-base w-full" style={{ paddingLeft: '2.8rem' }} />
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-main)', marginTop: '0.5rem', opacity: 0.7 }}>Update your solved case count manually.</p>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>Actively Pending Cases</label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <FileText size={18} style={{ position: 'absolute', left: '1rem', color: 'var(--accent-blue)' }}/>
                  <input type="number" name="casesPending" value={profileData.casesPending} onChange={handleChange} className="input-base w-full" style={{ paddingLeft: '2.8rem' }} />
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-main)', marginTop: '0.5rem', opacity: 0.7 }}>Reflects your active docket workload.</p>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>Cases Adjourned</label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <FileText size={18} style={{ position: 'absolute', left: '1rem', color: '#f59e0b' }}/>
                  <input type="number" name="casesAdjourned" value={profileData.casesAdjourned || ''} onChange={handleChange} className="input-base w-full" style={{ paddingLeft: '2.8rem' }} />
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-main)', marginTop: '0.5rem', opacity: 0.7 }}>Track delayed or postponed proceedings.</p>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>Cases Currently in Trial</label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <Briefcase size={18} style={{ position: 'absolute', left: '1rem', color: '#ef4444' }}/>
                  <input type="number" name="casesInTrial" value={profileData.casesInTrial || ''} onChange={handleChange} className="input-base w-full" style={{ paddingLeft: '2.8rem' }} />
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-main)', marginTop: '0.5rem', opacity: 0.7 }}>Active trials ongoing in your court.</p>
              </div>
            </div>
          </>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
              <ArrowLeft size={16} style={{ marginRight: '0.5rem' }} /> Go Back
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleLogout} style={{ color: '#ef4444' }}>
              <LogOut size={16} style={{ marginRight: '0.5rem' }} /> Log Out
            </button>
          </div>
          <button type="submit" className="btn btn-primary">Update Profile Settings</button>
        </div>

      </form>
    </div>
  );
};

export default Profile;
