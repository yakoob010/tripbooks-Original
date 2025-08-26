import React, { useState } from 'react';
import './CreateModal.css';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaLock } from 'react-icons/fa';
import { IoClose } from 'react-icons/io5';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebaseConfig';
import { AiFillEye, AiFillEyeInvisible } from 'react-icons/ai';

const CreateModal = ({ isOpen, onClose }) => {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, userId, password);
      navigate('/create');
      onClose();
      setUserId('');
      setPassword('');
      setError(null);
    } catch (err) {
      setError('Invalid User ID or Password. Please try again.');
      console.error('Error signing in:', err);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>
          <IoClose size={24} />
        </button>
        <div className="modal-left">
          <img 
            src="/images/popup.jpg" 
            alt="Modal Visual" 
            className="modal-image" 
          />
        </div>
        <div className="modal-right">
          <div className="modal-logo-header">
            <img 
              src="/images/logo.png" 
              alt="Logo" 
              className="modal-logo" 
            />
          </div>
          <h3>Enter Your Credentials</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="userId">
                <FaUser /> User ID
              </label>
              <input
                type="text"
                id="userId"
                name="userId"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="Enter your User ID"
                required
              />
            </div>
            <div className="form-group password-group">
              <label htmlFor="password">
                <FaLock /> Password
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your Password"
                required
              />
              <span
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                role="button"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
              </span>
            </div>
            {error && <p className="error-message">{error}</p>}
            <button type="submit" className="enter-button">
              Enter
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateModal;
