import React, { useState, useEffect } from 'react';
import { 
  X, 
  User, 
  Mail, 
  Phone, 
  ShieldCheck, 
  Zap, 
  Car, 
  Calendar, 
  FileText, 
  Activity,
  CheckCircle2
} from 'lucide-react';
import { authApi } from '../api/authApi';

export const UserDetailModal = ({ userId, user: initialUser, onClose }) => {
  const [user, setUser] = useState(initialUser || null);
  const [loading, setLoading] = useState(false);

  const fetchUserDetails = async () => {
    if (!userId && !initialUser?.id) return;
    const targetId = userId || initialUser.id;
    setLoading(true);
    try {
      const data = await authApi.getUserById(targetId);
      setUser(data);
    } catch (err) {
      console.warn('Using local user data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserDetails();
  }, [userId]);

  if (!user) return null;

  const isAdmin = user.role === 'ROLE_ADMIN';

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 1000,
      background: 'rgba(13, 19, 31, 0.82)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{
        background: '#ffffff',
        borderRadius: '24px',
        width: '100%',
        maxWidth: '560px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.4)',
        border: '1px solid #e2e8f0',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {/* Header Banner */}
        <div style={{
          padding: '24px 28px',
          borderBottom: '1px solid #f1f5f9',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: isAdmin 
            ? 'linear-gradient(135deg, #4c1d95 0%, #1e1b4b 100%)' 
            : 'linear-gradient(135deg, #064e3b 0%, #0d131f 100%)',
          color: '#ffffff',
          borderRadius: '24px 24px 0 0',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              background: isAdmin ? '#7c3aed' : '#00c853',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.4rem',
              fontWeight: 900,
              color: '#ffffff',
              boxShadow: `0 0 16px ${isAdmin ? 'rgba(124, 58, 237, 0.5)' : 'rgba(0, 200, 83, 0.5)'}`,
            }}>
              {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#ffffff' }}>
                  {user.name}
                </h2>
                <span style={{
                  padding: '3px 8px',
                  borderRadius: '9999px',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  background: 'rgba(255, 255, 255, 0.2)',
                  color: '#ffffff',
                }}>
                  ID #{user.id}
                </span>
              </div>
              <div style={{
                fontSize: '0.78rem',
                color: isAdmin ? '#c084fc' : '#86efac',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                marginTop: '3px',
              }}>
                {isAdmin ? <ShieldCheck size={14} /> : <Zap size={14} />}
                <span>{isAdmin ? 'Grid Operations Administrator' : 'Registered EV Driver'}</span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: 'none',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#ffffff',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Details */}
        <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '18px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Mail size={18} color="#64748b" />
              <div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>EMAIL ADDRESS</div>
                <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0f172a' }}>{user.email}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Phone size={18} color="#64748b" />
              <div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>PHONE NUMBER</div>
                <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0f172a' }}>{user.phone || '+1-555-0199'}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Car size={18} color="#64748b" />
              <div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>
                  {isAdmin ? 'ASSIGNED GRID UNIT' : 'REGISTERED EV VEHICLE'}
                </div>
                <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0f172a' }}>
                  {user.vehicle || (isAdmin ? 'Grid Balancer Station Unit' : 'Tesla Model 3 / Tata Nexon EV')}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Calendar size={18} color="#64748b" />
              <div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>ACCOUNT CREATION</div>
                <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0f172a' }}>
                  {user.createdAt ? new Date(user.createdAt).toLocaleString() : 'Active Member'}
                </div>
              </div>
            </div>
          </div>

          {/* Security & Access Level Box */}
          <div style={{
            background: 'rgba(2, 132, 199, 0.08)',
            border: '1px solid rgba(2, 132, 199, 0.25)',
            borderRadius: '16px',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a' }}>
                RBAC Security Role
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                {isAdmin ? 'Full root access to Station CMS and Grid Power control' : 'Driver privileges for reservations and billing'}
              </div>
            </div>

            <span style={{
              padding: '4px 12px',
              borderRadius: '9999px',
              fontSize: '0.78rem',
              fontWeight: 800,
              background: isAdmin ? '#7c3aed' : '#0284c7',
              color: '#ffffff',
            }}>
              {user.role || (isAdmin ? 'ROLE_ADMIN' : 'ROLE_CUSTOMER')}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          padding: '16px 28px',
          borderTop: '1px solid #f1f5f9',
          background: '#f8fafc',
          borderRadius: '0 0 24px 24px',
          display: 'flex',
          justifyContent: 'flex-end',
        }}>
          <button
            onClick={onClose}
            className="btn btn-primary"
            style={{ padding: '8px 24px', fontSize: '0.88rem' }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
