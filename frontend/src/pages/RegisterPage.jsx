import React, { useState } from 'react';
import { 
  UserPlus, 
  User, 
  Lock, 
  Mail, 
  Phone, 
  Shield, 
  Zap, 
  Sparkles, 
  CheckCircle2, 
  Eye, 
  EyeOff,
  RefreshCw,
  AlertTriangle,
  Wifi,
  WifiOff
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Link, useNavigate } from 'react-router-dom';

export const RegisterPage = () => {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'ROLE_CUSTOMER',
    vehicle: 'Tesla Model 3',
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      toast.error('Please complete all required fields (Name, Email, Password)');
      return;
    }
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      const res = await register(formData);
      toast.success(
        `Welcome to VoltGrid, ${res.user.name}!`,
        res.user.role === 'ROLE_ADMIN' ? '✅ Grid Admin Registered' : '✅ EV Driver Account Created'
      );
      if (res.user.role === 'ROLE_ADMIN') {
        navigate('/admin/grid');
      } else {
        navigate('/stations');
      }
    } catch (err) {
      toast.error(err.message || 'Registration error');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickFill = (roleType) => {
    if (roleType === 'ROLE_ADMIN') {
      setFormData({
        name: 'Sarah Grid Admin',
        email: 'sarah.admin@voltgrid.com',
        password: 'adminpassword123',
        phone: '+1-555-0188',
        role: 'ROLE_ADMIN',
        vehicle: 'Grid Control Unit Hub',
      });
    } else {
      setFormData({
        name: 'Alex Driver',
        email: 'alex.driver@voltgrid.com',
        password: 'password123',
        phone: '+1-555-0199',
        role: 'ROLE_CUSTOMER',
        vehicle: 'Tesla Model 3',
      });
    }
  };

  const inputStyle = {
    width: '100%',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#ffffff',
    borderRadius: '10px',
    padding: '11px 14px',
    fontSize: '0.9rem',
    outline: 'none',
    fontFamily: 'inherit',
    transition: 'all 0.2s',
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.72rem',
    fontWeight: 700,
    color: '#64748b',
    marginBottom: '6px',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  };

  return (
    <div style={{ maxWidth: '1060px', margin: '24px auto', padding: '0 12px' }}>
      <div className="auth-register-grid">
        {/* Left Side: Visual Showcase Banner */}
        <div className="auth-banner-side" style={{
          position: 'relative',
          background: 'linear-gradient(155deg, rgba(17, 18, 21, 0.92) 0%, rgba(26, 28, 34, 0.88) 100%), url("/images/ev_charger_hub.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '44px 36px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          color: '#ffffff',
          overflow: 'hidden',
        }}>
          {/* Glow effects */}
          <div style={{
            position: 'absolute',
            top: '-15%',
            left: '-15%',
            width: '65%',
            height: '65%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 200, 83, 0.1) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          {/* Top Brand Pill */}
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '9999px',
              background: 'rgba(255, 90, 31, 0.14)',
              border: '1px solid rgba(255, 90, 31, 0.35)',
              color: '#ff5a1f',
              fontSize: '0.78rem',
              fontWeight: 800,
              marginBottom: '24px',
              letterSpacing: '0.06em',
            }}>
              <Zap size={13} />
              <span>JOIN THE CLEAN REVOLUTION</span>
            </div>

            <h2 style={{ fontSize: '1.9rem', fontWeight: 900, lineHeight: 1.2, marginBottom: '14px', color: '#ffffff' }}>
              Charge Smarter. Drive Further.
            </h2>
            <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.65 }}>
              Whether you are an EV driver reserving high-speed fast chargers or a grid operator balancing municipal substations, VoltGrid gives you instant power telematics.
            </p>
          </div>

          {/* Perks */}
          <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: '14px', margin: '24px 0' }}>
            {[
              'Instant slot reservation & smart queue management',
              'Direct battery telemetry & kWh power live meter',
              'Zero cancellation penalties & digital invoices',
            ].map((text, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.85rem', color: i === 1 ? '#00c853' : '#94a3b8' }}>
                <div style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: 'rgba(0, 200, 83, 0.12)',
                  border: '1px solid rgba(0, 200, 83, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <CheckCircle2 size={13} color="#00c853" />
                </div>
                <span>{text}</span>
              </div>
            ))}
          </div>

          <div style={{ position: 'relative', zIndex: 2, fontSize: '0.73rem', color: '#1e293b' }}>
            Safe & encrypted ISO 15118 EV charging standard protocol
          </div>
        </div>

        {/* Right Side: Registration Form */}
        <div style={{ 
          padding: '36px 40px', 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center',
          background: '#16181d',
          borderLeft: '1px solid rgba(255, 255, 255, 0.08)',
          overflowY: 'auto',
        }}>
          {/* Header */}
          <div style={{ marginBottom: '22px' }}>
            <h1 style={{ fontSize: '1.7rem', fontWeight: 900, color: '#ffffff', marginBottom: '4px' }}>
              Create Your VoltGrid Account
            </h1>
            <p style={{ color: '#64748b', fontSize: '0.86rem' }}>
              Join the future of intelligent electric vehicle charging
            </p>
          </div>

          {/* Quick Demo Pre-fills */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '12px',
            padding: '12px 14px',
            marginBottom: '20px',
          }}>
            <div style={{ fontSize: '0.68rem', color: '#475569', fontWeight: 800, textTransform: 'uppercase', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '5px', letterSpacing: '0.06em' }}>
              <Sparkles size={11} color="#00a844" />
              <span>1-Click Autofill Template</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <button
                type="button"
                onClick={() => handleQuickFill('ROLE_CUSTOMER')}
                style={{ 
                  padding: '9px 10px', 
                  fontSize: '0.78rem', 
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(0, 200, 83, 0.08)',
                  border: '1px solid rgba(0, 200, 83, 0.2)',
                  borderRadius: '9px',
                  color: '#4ade80',
                  cursor: 'pointer',
                  fontWeight: 700,
                }}
              >
                <User size={13} color="#00a844" />
                <span>Fill Driver Profile</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickFill('ROLE_ADMIN')}
                style={{ 
                  padding: '9px 10px', 
                  fontSize: '0.78rem', 
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(124, 58, 237, 0.08)',
                  border: '1px solid rgba(124, 58, 237, 0.2)',
                  borderRadius: '9px',
                  color: '#c084fc',
                  cursor: 'pointer',
                  fontWeight: 700,
                }}
              >
                <Shield size={13} color="#7c3aed" />
                <span>Fill Admin Profile</span>
              </button>
            </div>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {/* Role Selection */}
            <div>
              <label style={labelStyle}>Account Role *</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div
                  onClick={() => setFormData((p) => ({ ...p, role: 'ROLE_CUSTOMER' }))}
                  style={{
                    border: formData.role === 'ROLE_CUSTOMER' ? '2px solid #00c853' : '1px solid rgba(255,255,255,0.1)',
                    background: formData.role === 'ROLE_CUSTOMER' ? 'rgba(0, 200, 83, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                    borderRadius: '12px',
                    padding: '12px',
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <User size={18} color={formData.role === 'ROLE_CUSTOMER' ? '#00c853' : '#475569'} style={{ margin: '0 auto 4px' }} />
                  <div style={{ fontWeight: 800, fontSize: '0.82rem', color: formData.role === 'ROLE_CUSTOMER' ? '#4ade80' : '#94a3b8' }}>
                    ⚡ EV Driver
                  </div>
                  <div style={{ fontSize: '0.67rem', color: '#475569' }}>Reserve & Charge EV</div>
                </div>

                <div
                  onClick={() => setFormData((p) => ({ ...p, role: 'ROLE_ADMIN' }))}
                  style={{
                    border: formData.role === 'ROLE_ADMIN' ? '2px solid #7c3aed' : '1px solid rgba(255,255,255,0.1)',
                    background: formData.role === 'ROLE_ADMIN' ? 'rgba(124, 58, 237, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                    borderRadius: '12px',
                    padding: '12px',
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Shield size={18} color={formData.role === 'ROLE_ADMIN' ? '#7c3aed' : '#475569'} style={{ margin: '0 auto 4px' }} />
                  <div style={{ fontWeight: 800, fontSize: '0.82rem', color: formData.role === 'ROLE_ADMIN' ? '#c084fc' : '#94a3b8' }}>
                    🛡️ Grid Operator
                  </div>
                  <div style={{ fontSize: '0.67rem', color: '#475569' }}>Balance & CMS</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={labelStyle}>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Sathvik"
                  required
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'rgba(0, 200, 83, 0.5)';
                    e.target.style.boxShadow = '0 0 0 3px rgba(0, 200, 83, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div>
                <label style={labelStyle}>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@email.com"
                  required
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'rgba(0, 200, 83, 0.5)';
                    e.target.style.boxShadow = '0 0 0 3px rgba(0, 200, 83, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={labelStyle}>Password *</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Min. 6 characters"
                    required
                    style={{ ...inputStyle, paddingRight: '40px' }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'rgba(0, 200, 83, 0.5)';
                      e.target.style.boxShadow = '0 0 0 3px rgba(0, 200, 83, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'transparent',
                      border: 'none',
                      color: '#64748b',
                      cursor: 'pointer',
                      display: 'flex',
                      padding: '2px',
                    }}
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <div>
                <label style={labelStyle}>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1-555-0199"
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'rgba(0, 200, 83, 0.5)';
                    e.target.style.boxShadow = '0 0 0 3px rgba(0, 200, 83, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>
            </div>

            <div>
              <label style={labelStyle}>Primary EV Vehicle Model</label>
              <select
                name="vehicle"
                value={formData.vehicle}
                onChange={handleChange}
                style={{ ...inputStyle, cursor: 'pointer' }}
              >
                <option value="Tesla Model 3">Tesla Model 3 (CCS2 / Fast 150kW)</option>
                <option value="Tata Nexon EV Max">Tata Nexon EV Max (CCS2 / 50kW)</option>
                <option value="Hyundai Ioniq 5">Hyundai Ioniq 5 (800V Ultra Fast)</option>
                <option value="MG ZS EV">MG ZS EV (CCS2 / 50kW)</option>
                <option value="Audi e-tron GT">Audi e-tron GT (High Power)</option>
                <option value="Grid Fleet Vehicle">Grid Fleet Telematics Vehicle</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{ 
                width: '100%', 
                padding: '13px', 
                fontSize: '0.97rem', 
                fontWeight: 800, 
                borderRadius: '12px',
                background: loading
                  ? '#334155'
                  : formData.role === 'ROLE_ADMIN' 
                  ? 'linear-gradient(135deg, #7c3aed, #6d28d9)' 
                  : 'linear-gradient(135deg, #00c853, #00a844)',
                color: '#ffffff',
                border: 'none',
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: loading ? 'none' : formData.role === 'ROLE_ADMIN' 
                  ? '0 4px 16px rgba(124, 58, 237, 0.35)' 
                  : '0 4px 16px rgba(0, 200, 83, 0.35)',
                transition: 'all 0.2s',
                marginTop: '4px',
              }}
            >
              <UserPlus size={18} />
              <span>
                {loading
                  ? 'Connecting to User Service...'
                  : 'Complete Registration & Enter'}
              </span>
            </button>
          </form>

          {/* Login Connection Link */}
          <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.87rem', color: '#475569' }}>
            Already have a VoltGrid account?{' '}
            <Link to="/login" style={{ color: '#00c853', fontWeight: 800, textDecoration: 'none' }}>
              Sign In Here →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
