import React, { useState, useEffect } from 'react';
import { X, Mail, Lock, User } from 'lucide-react';
import './AuthModal.css';

const AuthModal = ({ isOpen, onClose, initialMode = 'login', onLogin }) => {
  const [mode, setMode] = useState(initialMode);
  const [role, setRole] = useState('judge');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setName('');
      setEmail('');
      setPassword('');
      setError('');
    }
  }, [isOpen]);

  const getUsers = () => {
    const users = localStorage.getItem('nyaya_users');
    return users ? JSON.parse(users) : [];
  };

  const saveUsers = (users) => {
    localStorage.setItem('nyaya_users', JSON.stringify(users));
  };

  const findUserByEmail = (email) => {
    const users = getUsers();
    return users.find(u => u.email.toLowerCase() === email.toLowerCase());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (mode === 'signup') {
      const existingUser = findUserByEmail(email);
      if (existingUser) {
        setError('An account with this email already exists. Please login.');
        return;
      }

      const users = getUsers();
      const newUser = { name, email, password, role };
      users.push(newUser);
      saveUsers(users);
      
      localStorage.setItem('nyaya_current_user', JSON.stringify(newUser));
      if (onLogin) onLogin(role);
      onClose();
    } else {
      const user = findUserByEmail(email);
      if (!user) {
        setError('No account found with this email. Please register first.');
        return;
      }
      if (user.password !== password) {
        setError('Incorrect password. Please try again.');
        return;
      }
      if (user.role !== role) {
        setError(`This account is registered as ${user.role}. Please select ${user.role} role.`);
        return;
      }

      localStorage.setItem('nyaya_current_user', JSON.stringify(user));
      if (onLogin) onLogin(role);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay animate-fade-in" onClick={onClose}>
      <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={20} />
        </button>
        
        <div className="modal-header">
          <h2>{mode === 'login' ? 'Welcome Back' : 'Join Nyaya Sarthi'}</h2>
          <p>{mode === 'login' ? 'Access your dashboard.' : 'Create your account.'}</p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          <button 
            type="button" 
            className={`btn w-full ${role === 'judge' ? 'btn-primary' : 'btn-secondary'}`} 
            onClick={() => setRole('judge')}
          >
            Judge
          </button>
          <button 
            type="button" 
            className={`btn w-full ${role === 'public' ? 'btn-primary' : 'btn-secondary'}`} 
            onClick={() => setRole('public')}
          >
            Public
          </button>
        </div>

        {error && (
          <div className="error-message" style={{ 
            backgroundColor: '#fee2e2', 
            color: '#dc2626', 
            padding: '0.75rem', 
            borderRadius: '8px', 
            marginBottom: '1rem',
            fontSize: '0.875rem'
          }}>
            {error}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <div className="form-group">
              <label>Full Name</label>
              <div className="input-with-icon">
                <User size={18} />
                <input 
                  type="text" 
                  className="input-base w-full" 
                  placeholder={role === 'judge' ? 'Honorable [Name]' : 'Your Name'} 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required 
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label>Secure Email</label>
            <div className="input-with-icon">
              <Mail size={18} />
              <input 
                type="email" 
                className="input-base w-full" 
                placeholder={role === 'judge' ? 'judge@nyayasarthi.gov' : 'email@example.com'} 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-with-icon">
              <Lock size={18} />
              <input 
                type="password" 
                className="input-base w-full" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-full mt-4 btn-lg">
            {mode === 'login' ? 'Authenticate' : 'Create Profile'}
          </button>
        </form>

        <div className="modal-footer">
          {mode === 'login' ? (
            <p>New to the platform? <button onClick={() => { setError(''); setMode('signup'); }} className="text-button">Request Access</button></p>
          ) : (
            <p>Already registered? <button onClick={() => { setError(''); setMode('login'); }} className="text-button">Secure Login</button></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
