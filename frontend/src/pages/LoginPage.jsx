import React, { useState } from 'react';
import { 
  LogIn, 
  User, 
  Lock, 
  Sparkles, 
  Shield, 
  ArrowRight, 
  Zap, 
  UserPlus, 
  CheckCircle2, 
  Eye, 
  EyeOff,
  RefreshCw,
  AlertTriangle,
  Server,
  Wifi,
  WifiOff
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Link, useNavigate } from 'react-router-dom';

export const LoginPage = () => {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }
    if (!password) {
      toast.error('Please enter your password');
      return;
    }
    setLoading(true);
    try {
      const res = await login(email, password);
      toast.success(
        `Welcome back, ${res.user.name}!`,
        res.user.role === 'ROLE_ADMIN' ? '✅ Grid Admin Access' : '✅ EV Driver Portal'
      );
      if (res.user.role === 'ROLE_ADMIN') {
        navigate('/admin/grid');
      } else {
        navigate('/stations');
      }
    } catch (err) {
      toast.error(err.message || 'Authentication error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = (userProfile) => {
    setEmail(userProfile.email);
    setPassword(userProfile.password || 'password123');
  };

  return (
    <div style={{ maxWidth: '1020px', margin: '24px auto', padding: '0 12px' }}>
      <div className="auth-split-grid">
        {/* Left Side: Visual Showcase Banner */}
        <div className="auth-banner-side" style={{
          position: 'relative',
          background: 'linear-gradient(155deg, rgba(17, 18, 21, 0.92) 0%, rgba(26, 28, 34, 0.88) 100%), url("/images/ev_supercharger_hero.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '44px 36px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          color: '#ffffff',
          overflow: 'hidden',
        }}>
          {/* Animated Background glow */}
          <div style={{
            position: 'absolute',
            top: '-20%',
            left: '-10%',
            width: '60%',
            height: '60%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 200, 83, 0.12) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute',
            bottom: '-10%',
            right: '-10%',
            width: '50%',
            height: '50%',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(2, 132, 199, 0.1) 0%, transparent 70%)',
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
              <span>VOLTGRID FAST MESH</span>
            </div>

            <h2 style={{ fontSize: '1.95rem', fontWeight: 900, lineHeight: 1.2, marginBottom: '14px', color: '#ffffff' }}>
              High-Speed EV Telemetry & Grid Balance.
            </h2>
            <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: 1.65 }}>
              Connect directly to ultra-fast CCS2 chargers, monitor live battery state of charge (SoC), and pay dynamically.
            </p>
          </div>

          {/* Key Feature Bullets */}
          <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: '14px', margin: '28px 0' }}>
            {[
              { text: 'Real-time power rate stream up to 150 kW DC', highlight: false },
              { text: 'Nationwide smart substation load balancing', highlight: false },
              { text: '100% green energy certificate invoices', highlight: true },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.86rem', color: item.highlight ? '#00c853' : '#94a3b8' }}>
                <div style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: 'rgba(0, 200, 83, 0.15)',
                  border: '1px solid rgba(0, 200, 83, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <CheckCircle2 size={13} color="#00c853" />
                </div>
                <span>{item.text}</span>
              </div>
            ))}
          </div>

          {/* Footer note */}
          <div style={{ position: 'relative', zIndex: 2, fontSize: '0.75rem', color: '#334155' }}>
            VoltGrid Cloud Mesh v2.4 • Eureka & Spring Gateway Connected
          </div>
        </div>

        {/* Right Side: Sign In Form */}
        <div style={{ 
          padding: '44px 40px', 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center',
          background: '#16181d',
          borderLeft: '1px solid rgba(255, 255, 255, 0.08)',
        }}>
          {/* Header */}
          <div style={{ marginBottom: '24px' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#ffffff', marginBottom: '6px' }}>
              Sign In to Your Account
            </h1>
            <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
              Welcome back to your VoltGrid EV charging dashboard
            </p>
          </div>

          {/* 1-Click Demo Profiles */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '14px',
            padding: '14px',
            marginBottom: '22px',
          }}>
            <div style={{ fontSize: '0.7rem', color: '#475569', fontWeight: 800, textTransform: 'uppercase', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '5px', letterSpacing: '0.06em' }}>
              <Sparkles size={12} color="#00c853" />
              <span>Quick Demo Profiles (From Database)</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <button
                type="button"
                onClick={() => handleQuickDemo({ email: 'alex.driver@voltgrid.com', password: 'password123' })}
                style={{ 
                  padding: '10px 12px', 
                  fontSize: '0.8rem', 
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px',
                  background: 'rgba(0, 200, 83, 0.08)',
                  border: '1px solid rgba(0, 200, 83, 0.2)',
                  borderRadius: '10px',
                  color: '#4ade80',
                  cursor: 'pointer',
                  fontWeight: 700,
                  transition: 'all 0.2s',
                }}
              >
                <User size={14} color="#00a844" />
                <div style={{ textAlign: 'left', lineHeight: 1.2 }}>
                  <div style={{ fontWeight: 800 }}>Alex Driver</div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b' }}>EV Customer (Driver)</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo({ email: 'sarah.admin@voltgrid.com', password: 'adminpassword123' })}
                style={{ 
                  padding: '10px 12px', 
                  fontSize: '0.8rem', 
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px',
                  background: 'rgba(124, 58, 237, 0.08)',
                  border: '1px solid rgba(124, 58, 237, 0.2)',
                  borderRadius: '10px',
                  color: '#c084fc',
                  cursor: 'pointer',
                  fontWeight: 700,
                  transition: 'all 0.2s',
                }}
              >
                <Shield size={14} color="#7c3aed" />
                <div style={{ textAlign: 'left', lineHeight: 1.2 }}>
                  <div style={{ fontWeight: 800 }}>Sarah Admin</div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b' }}>Grid Operator (Admin)</div>
                </div>
              </button>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#64748b', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. alex.driver@voltgrid.com"
                required
                style={{
                  width: '100%',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: '#ffffff',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  fontSize: '0.93rem',
                  outline: 'none',
                  transition: 'all 0.2s',
                  fontFamily: 'inherit',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'rgba(0, 200, 83, 0.5)';
                  e.target.style.boxShadow = '0 0 0 3px rgba(0, 200, 83, 0.12)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: '#64748b', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  style={{
                    width: '100%',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: '#ffffff',
                    borderRadius: '12px',
                    padding: '12px 44px 12px 16px',
                    fontSize: '0.93rem',
                    outline: 'none',
                    transition: 'all 0.2s',
                    fontFamily: 'inherit',
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'rgba(0, 200, 83, 0.5)';
                    e.target.style.boxShadow = '0 0 0 3px rgba(0, 200, 83, 0.12)';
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
                    right: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'transparent',
                    border: 'none',
                    color: '#64748b',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '2px',
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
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
                  : 'linear-gradient(135deg, #00c853, #00a844)',
                color: '#ffffff',
                border: 'none',
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: loading ? 'none' : '0 4px 16px rgba(0, 200, 83, 0.35)',
                transition: 'all 0.2s',
                marginTop: '4px',
              }}
            >
              <LogIn size={18} />
              <span>{loading ? 'Authenticating...' : 'Sign In Now'}</span>
            </button>
          </form>

          {/* Register Link */}
          <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.88rem', color: '#475569' }}>
            Don't have an account yet?{' '}
            <Link to="/register" style={{ color: '#00c853', fontWeight: 800, textDecoration: 'none' }}>
              Register Here →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
