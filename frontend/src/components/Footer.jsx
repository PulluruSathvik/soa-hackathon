import React from 'react';
import { Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer style={{
      background: '#ebe7df',
      color: '#3f3f46',
      borderTop: '1px solid #d4cfc4',
      marginTop: 'auto',
      padding: '44px 32px 24px',
    }}>
      <div style={{
        maxWidth: '1480px',
        margin: '0 auto',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '32px',
          marginBottom: '36px',
        }}>
          {/* Brand Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div style={{
                width: '34px',
                height: '34px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #ff5a1f, #f59e0b)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Zap size={18} color="#ffffff" fill="#ffffff" />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, color: '#111215' }}>
                VOLT<span style={{ color: '#ff5a1f' }}>GRID</span>
              </span>
            </div>
            <p style={{ fontSize: '0.84rem', color: '#52525b', lineHeight: 1.6, marginBottom: '14px' }}>
              Architectural EV charging infrastructure, live substation load telemetry, and dynamic session tariffs.
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <span className="badge badge-green">100% Clean Energy</span>
              <span className="badge badge-amber">Grid Mesh v2</span>
            </div>
          </div>

          {/* Driver Links */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              fontWeight: 700,
              color: '#111215',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '14px',
            }}>
              Driver Network
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '9px', fontSize: '0.86rem' }}>
              <li><Link to="/stations" style={{ color: '#52525b', fontWeight: 500 }}>Station Atlas</Link></li>
              <li><Link to="/cockpit" style={{ color: '#52525b', fontWeight: 500 }}>Live Telemetry Cockpit</Link></li>
              <li><Link to="/sessions" style={{ color: '#52525b', fontWeight: 500 }}>Session History</Link></li>
              <li><Link to="/billing" style={{ color: '#52525b', fontWeight: 500 }}>Invoices & Receipts</Link></li>
            </ul>
          </div>

          {/* Operator Links */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              fontWeight: 700,
              color: '#111215',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '14px',
            }}>
              Grid Operators
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '9px', fontSize: '0.86rem' }}>
              <li><Link to="/admin/grid" style={{ color: '#52525b', fontWeight: 500 }}>Grid Load Balancer</Link></li>
              <li><Link to="/admin/stations" style={{ color: '#52525b', fontWeight: 500 }}>Hub Fleet CMS</Link></li>
              <li><Link to="/login" style={{ color: '#52525b', fontWeight: 500 }}>Portal Sign In</Link></li>
              <li><Link to="/register" style={{ color: '#52525b', fontWeight: 500 }}>Create Account</Link></li>
            </ul>
          </div>

          {/* Microservices Mesh */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              fontWeight: 700,
              color: '#111215',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '14px',
            }}>
              Service Topology
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: '#52525b' }}>
              <div><strong style={{ color: '#111215' }}>:8081</strong> User & JWT Auth</div>
              <div><strong style={{ color: '#111215' }}>:8082</strong> Station & Load (kW)</div>
              <div><strong style={{ color: '#111215' }}>:8083</strong> Booking & SoC</div>
              <div><strong style={{ color: '#111215' }}>:8084</strong> Billing & Tariffs</div>
              <div><strong style={{ color: '#111215' }}>:8085</strong> Tariff Management</div>
              <div><strong style={{ color: '#111215' }}>:8086</strong> Energy Monitoring</div>
            </div>
          </div>
        </div>

        <div style={{
          paddingTop: '18px',
          borderTop: '1px solid #d4cfc4',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          fontSize: '0.78rem',
          fontFamily: 'var(--font-mono)',
          color: '#71717a',
        }}>
          <div>© {new Date().getFullYear()} VOLTGRID OS. ALL RIGHTS RESERVED.</div>
          <div>NATIONWIDE SMART EV CHARGING & GRID STABILIZATION</div>
        </div>
      </div>
    </footer>
  );
};
