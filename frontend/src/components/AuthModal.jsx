import React, { useState } from 'react';
import { X, LogIn, UserPlus, Shield, User, Lock, Mail, Phone, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export const AuthModal = ({ isOpen, onClose }) => {
  const { login, register } = useAuth();
  const toast = useToast();

  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '+1-555-0199',
    role: 'ROLE_CUSTOMER',
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === 'login') {
        const res = await login(formData.email, formData.password);
        toast.success(`Welcome back, ${res.user.name}!`, 'Authentication Success');
      } else {
        const res = await register(formData);
        toast.success(`Account created for ${res.user.name}!`, 'Registration Complete');
      }
      onClose();
    } catch (err) {
      toast.error(err.message || 'Authentication error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickFill = (type) => {
    if (type === 'driver') {
      setFormData({
        name: 'Alex Driver',
        email: 'alex.driver@voltgrid.com',
        password: 'password123',
        phone: '+1-555-0199',
        role: 'ROLE_CUSTOMER',
      });
      setMode('login');
    } else {
      setFormData({
        name: 'Sarah Grid Admin',
        email: 'sarah.admin@voltgrid.com',
        password: 'adminpassword123',
        phone: '+1-555-0188',
        role: 'ROLE_ADMIN',
      });
      setMode('login');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: '32px', maxWidth: '480px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0f172a', margin: 0 }}>
              {mode === 'login' ? 'Sign In to VoltGrid' : 'Join the EV Network'}
            </h2>
            <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '3px' }}>
              {mode === 'login' ? 'Access your active sessions and dynamic tariffs' : 'Register your driver or grid operator profile'}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: '#f1f5f9',
              border: 'none',
              borderRadius: '50%',
              color: '#64748b',
              cursor: 'pointer',
              padding: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab switcher */}
        <div style={{
          display: 'flex',
          background: '#f1f5f9',
          padding: '4px',
          borderRadius: '9999px',
          marginBottom: '20px',
        }}>
          <button
            type="button"
            onClick={() => setMode('login')}
            style={{
              flex: 1,
              border: 'none',
              background: mode === 'login' ? '#00c853' : 'transparent',
              color: mode === 'login' ? '#ffffff' : '#64748b',
              fontWeight: 800,
              padding: '9px',
              borderRadius: '9999px',
              cursor: 'pointer',
              fontSize: '0.88rem',
              transition: 'all 0.2s',
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            style={{
              flex: 1,
              border: 'none',
              background: mode === 'register' ? '#00c853' : 'transparent',
              color: mode === 'register' ? '#ffffff' : '#64748b',
              fontWeight: 800,
              padding: '9px',
              borderRadius: '9999px',
              cursor: 'pointer',
              fontSize: '0.88rem',
              transition: 'all 0.2s',
            }}
          >
            Create Account
          </button>
        </div>

        {/* Quick Demo Pre-fills */}
        <div style={{
          background: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '16px',
          padding: '14px',
          marginBottom: '20px',
        }}>
          <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Sparkles size={14} color="#00a844" />
            Instant Demo Profiles
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <button
              type="button"
              onClick={() => handleQuickFill('driver')}
              className="btn btn-outline"
              style={{ padding: '8px 12px', fontSize: '0.8rem', justifyContent: 'flex-start' }}
            >
              <User size={14} color="#00a844" />
              <span>EV Driver</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickFill('admin')}
              className="btn btn-outline"
              style={{ padding: '8px 12px', fontSize: '0.8rem', justifyContent: 'flex-start' }}
            >
              <Shield size={14} color="#7c3aed" />
              <span>Grid Admin</span>
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                className="form-input"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Alex Driver"
                required
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              className="form-input"
              value={formData.email}
              onChange={handleChange}
              placeholder="alex.driver@voltgrid.com"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-input"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />
          </div>

          {mode === 'register' && (
            <>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  className="form-input"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1-555-0199"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Account Role</label>
                <select
                  name="role"
                  className="form-select"
                  value={formData.role}
                  onChange={handleChange}
                >
                  <option value="ROLE_CUSTOMER">EV Driver (ROLE_CUSTOMER)</option>
                  <option value="ROLE_ADMIN">Grid Operator / Admin (ROLE_ADMIN)</option>
                </select>
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{ width: '100%', padding: '13px', marginTop: '10px' }}
          >
            {mode === 'login' ? <LogIn size={18} /> : <UserPlus size={18} />}
            <span>{loading ? 'Authenticating...' : mode === 'login' ? 'Sign In' : 'Create Account'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
