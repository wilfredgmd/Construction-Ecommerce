import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginModal({ isOpen, onClose, type, onSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [step, setStep] = useState(1);
  const [identifier, setIdentifier] = useState('');
  const [username, setUsername] = useState('');
  const navigate = useNavigate();


  if (!isOpen) return null;

  const handleClose = () => {
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login/register
    const loggedName = isRegister ? username : identifier.split('@')[0] || 'User';
    if (onSuccess) onSuccess(loggedName);
    
    if (type !== 'seller') {
      alert(`${isRegister ? 'Registered' : 'Logged in'} successfully as ${type}`);
    }
    
    handleClose();
    if (type === 'seller') {
      navigate('/seller', { state: { isNewRegistration: isRegister, username: username || identifier.split('@')[0], email: identifier } });
    }
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content login-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={handleClose}>
          <i className="fas fa-times"></i>
        </button>

        {step === 1 && (
          <>
            <h2 className="login-title">
              {isRegister ? 'Register' : 'Login'} as {type === 'seller' ? 'Seller' : 'Customer'}
            </h2>
            
            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label>Email ID / Mobile Number</label>
                <input type="text" placeholder="Enter Email or Mobile" required value={identifier} onChange={e => setIdentifier(e.target.value)} />
              </div>
              
              {isRegister && (
                <div className="form-group">
                  <label>Username</label>
                  <input type="text" placeholder="Enter username" required value={username} onChange={e => setUsername(e.target.value)} />
                </div>
              )}

              <div className="form-group">
                <label>Password</label>
                <input type="password" placeholder="Enter Password" required />
              </div>

              <button type="submit" className="login-submit-btn">
                {isRegister ? 'Register' : 'Login'}
              </button>
            </form>

            <div className="login-toggle">
              {isRegister ? 'Already have an account?' : "Don't have an account?"} 
              <button type="button" onClick={() => setIsRegister(!isRegister)} className="login-toggle-btn">
                {isRegister ? 'Login here' : 'Register here'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
