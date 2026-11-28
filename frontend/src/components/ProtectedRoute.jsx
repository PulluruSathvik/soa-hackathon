import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Lock, ShieldAlert, LogIn, UserPlus, Zap, ArrowLeft } from 'lucide-react';

export const ProtectedRoute = ({ children, requireAdmin = false, requireCustomer = false }) => {
  const { user, isAuthenticated, isAdmin } = useAuth();

  // 1. If not logged in
  if (!isAuthenticated) {
    return (
      <div style={{ maxWidth: '580px', margin: '60px auto', padding: '0 20px', textAlign: 'center' }}>
        <div className="card-elevated" style={{ padding: '48px 32px', background: '#ffffff', borderRadius: '24px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: '#e8f5e9',
            border: '2px solid #00c853',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
          }}>
            <Lock size={30} color="#00c853" />
          </div>

          <div className="badge badge-green" style={{ marginBottom: '12px' }}>
            <Zap size={13} />
            <span>AUTHENTICATION REQUIRED</span>
          </div>

          <h2 style={{ fontSize: '1.85rem', fontWeight: 900, color: '#0f172a', marginBottom: '10px' }}>
            Sign In to Access This Feature
          </h2>

          <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '28px' }}>
            Please log in with your EV Driver or Grid Operator account to access charging telematics, reservations, or grid balancing.
          </p>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/login" className="btn btn-outline" style={{ padding: '12px 24px', fontSize: '0.95rem', borderRadius: '9999px' }}>
              <LogIn size={18} />
              <span>Sign In</span>
            </Link>

            <Link to="/register" className="btn btn-primary" style={{ padding: '12px 24px', fontSize: '0.95rem', borderRadius: '9999px' }}>
              <UserPlus size={18} />
              <span>Create Account</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 2. If Admin route required but user is an EV Driver (Customer)
  if (requireAdmin && !isAdmin) {
    return (
      <div style={{ maxWidth: '580px', margin: '60px auto', padding: '0 20px', textAlign: 'center' }}>
        <div className="card-elevated" style={{ padding: '48px 32px', background: '#ffffff', borderRadius: '24px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: '#fee2e2',
            border: '2px solid #ef4444',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
          }}>
            <ShieldAlert size={30} color="#ef4444" />
          </div>

          <div className="badge badge-red" style={{ marginBottom: '12px' }}>
            <span>OPERATOR ACCESS ONLY</span>
          </div>

          <h2 style={{ fontSize: '1.85rem', fontWeight: 900, color: '#0f172a', marginBottom: '10px' }}>
            Access Restricted to Grid Operators
          </h2>

          <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '28px' }}>
            You are currently signed in as <strong>{user.name}</strong> with an <strong>EV Driver</strong> account. Grid Balancer and Station CMS tools are strictly for Grid Operator accounts.
          </p>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/stations" className="btn btn-primary" style={{ padding: '12px 26px', fontSize: '0.95rem', borderRadius: '9999px' }}>
              <ArrowLeft size={16} />
              <span>Return to Driver Hub</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 3. If Customer route required but user is an Admin
  if (requireCustomer && isAdmin) {
    return (
      <div style={{ maxWidth: '580px', margin: '60px auto', padding: '0 20px', textAlign: 'center' }}>
        <div className="card-elevated" style={{ padding: '48px 32px', background: '#ffffff', borderRadius: '24px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: '#f3e8ff',
            border: '2px solid #7c3aed',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
          }}>
            <ShieldAlert size={30} color="#7c3aed" />
          </div>

          <div className="badge badge-purple" style={{ marginBottom: '12px' }}>
            <span>DRIVER PORTAL VIEW</span>
          </div>

          <h2 style={{ fontSize: '1.85rem', fontWeight: 900, color: '#0f172a', marginBottom: '10px' }}>
            Grid Operator Account
          </h2>

          <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '28px' }}>
            You are signed in as <strong>{user.name}</strong> (Grid Operator). Manage substations and load balancing from your operator command room.
          </p>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/admin/grid" className="btn btn-primary" style={{ background: '#7c3aed', borderColor: '#7c3aed', padding: '12px 26px', fontSize: '0.95rem', borderRadius: '9999px' }}>
              <ArrowLeft size={16} />
              <span>Go to Grid Command Balancer</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return children;
};


