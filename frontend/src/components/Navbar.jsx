import React, { useState, useEffect } from 'react';
import {
  Zap,
  MapPin,
  Activity,
  FileText,
  User,
  LogOut,
  LogIn,
  Cpu,
  Gauge,
  Sliders,
  Home,
  UserPlus,
  Users,
  Menu,
  X,
  Maximize,
  Minimize,
  Award,
  Navigation,
  Network,
  ShieldAlert,
  CheckCircle2,
  Radio,
  TrendingUp,
} from 'lucide-react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CleanEnergyCertificateModal } from './CleanEnergyCertificateModal';

export const TopUtilityBar = ({ activeSession, isLive, onOpenEureka }) => {
  const { isAuthenticated, isAdmin } = useAuth();
  const location = useLocation();
  const [isFullscreen, setIsFullscreen] = useState(Boolean(document.fullscreenElement));

  useEffect(() => {
    const handleFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => { });
    } else {
      document.exitFullscreen().catch(() => { });
    }
  };

  const routeTitles = {
    '/': 'Network Overview',
    '/stations': 'Station Atlas & Availability',
    '/cockpit': 'Live Telemetry Cockpit',
    '/sessions': 'Charging Session Logs',
    '/billing': 'Dynamic Tariff & Invoices',
    '/login': 'Driver & Operator Sign In',
    '/register': 'Create VoltGrid Account',
    '/admin/grid': 'Grid Load Balancer',
    '/admin/stations': 'Hub Fleet CMS',
    '/admin/users': 'Driver & Operator Directory',
    '/admin/billing': 'Billing & Tariff Audit',
    '/admin/tariffs': 'Tariff Management Service',
    '/admin/energy': 'Energy Monitoring Service',
    '/admin/error-lab': 'Resilience & Error Lab',
    '/admin/verification': 'System Verification',
  };

  const currentTitle = routeTitles[location.pathname] || 'VoltGrid OS';

  return (
    <div className="vg-topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          color: '#ff5a1f',
          background: '#fff0ea',
          border: '1px solid #ffd0bd',
          padding: '4px 10px',
          borderRadius: '6px',
        }}>
          VOLTGRID // OS
        </span>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.98rem', color: '#111215' }}>
          {currentTitle}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {/* Active Session Quick Pill */}
        {isAuthenticated && !isAdmin && activeSession && (activeSession.status === 'CHARGING' || activeSession.status === 'RESERVED') && (
          <Link
            to="/cockpit"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '6px 12px',
              borderRadius: '8px',
              background: '#111215',
              color: '#ffffff',
              fontSize: '0.78rem',
              fontWeight: 700,
              fontFamily: 'var(--font-mono)',
              textDecoration: 'none',
            }}
          >
            <span style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: '#0d9488',
              boxShadow: '0 0 8px #0d9488',
            }} />
            <span>{activeSession.status === 'CHARGING' ? 'CHARGING LIVE' : 'SLOT RESERVED'}</span>
          </Link>
        )}

        {/* Service Mesh Button */}
        {onOpenEureka && (
          <button
            onClick={onOpenEureka}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '8px',
              background: '#ffffff',
              border: '1px solid #d4cfc4',
              color: '#111215',
              fontSize: '0.78rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
            title="Inspect Eureka Microservice Mesh"
          >
            <Network size={14} color={isLive ? '#0d9488' : '#ff5a1f'} />
            <span>{isLive ? 'Mesh Live' : 'Mesh Sandbox'}</span>
          </button>
        )}

        {/* Fullscreen Button */}
        <button
          onClick={toggleFullscreen}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 12px',
            borderRadius: '8px',
            background: isFullscreen ? '#111215' : '#ffffff',
            border: '1px solid #d4cfc4',
            color: isFullscreen ? '#ffffff' : '#111215',
            fontSize: '0.78rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
          title={isFullscreen ? 'Exit Full Screen' : 'Toggle Full Screen'}
        >
          {isFullscreen ? <Minimize size={14} /> : <Maximize size={14} />}
          <span>{isFullscreen ? 'Exit' : 'Expand'}</span>
        </button>
      </div>
    </div>
  );
};

export const Navbar = ({ activeSession, isLive, setIsLive, onOpenEureka }) => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  const handleSignOut = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const getRailLinkStyle = ({ isActive }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px 14px',
    borderRadius: '10px',
    fontSize: '0.88rem',
    fontWeight: isActive ? 700 : 500,
    color: isActive ? '#ffffff' : '#a1a1aa',
    background: isActive ? 'linear-gradient(135deg, #ff5a1f 0%, #e04812 100%)' : 'transparent',
    border: isActive ? '1px solid rgba(255, 255, 255, 0.16)' : '1px solid transparent',
    boxShadow: isActive ? '0 6px 18px rgba(255, 90, 31, 0.32)' : 'none',
    transition: 'all 0.18s ease',
    textDecoration: 'none',
  });

  const getAdminRailStyle = ({ isActive }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '10px 14px',
    borderRadius: '10px',
    fontSize: '0.86rem',
    fontWeight: isActive ? 700 : 500,
    color: isActive ? '#ffffff' : '#a1a1aa',
    background: isActive ? 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)' : 'rgba(255, 255, 255, 0.03)',
    border: isActive ? '1px solid rgba(255, 255, 255, 0.18)' : '1px solid rgba(255, 255, 255, 0.06)',
    boxShadow: isActive ? '0 6px 18px rgba(13, 148, 136, 0.3)' : 'none',
    transition: 'all 0.18s ease',
    textDecoration: 'none',
  });

  const renderNavItems = (onItemClick) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.68rem',
        fontWeight: 700,
        letterSpacing: '0.1em',
        color: '#71717a',
        textTransform: 'uppercase',
        padding: '8px 14px 4px',
      }}>
        {isAdmin ? 'Grid Operations' : 'Navigation'}
      </div>

      <NavLink to="/" style={getRailLinkStyle} end onClick={onItemClick}>
        <Home size={16} />
        <span>Overview</span>
      </NavLink>

      {isAuthenticated ? (
        isAdmin ? (
          <>
            <NavLink to="/admin/grid" style={getAdminRailStyle} onClick={onItemClick}>
              <Gauge size={16} />
              <span>Grid Balancer</span>
            </NavLink>
            <NavLink to="/admin/stations" style={getAdminRailStyle} onClick={onItemClick}>
              <Sliders size={16} />
              <span>Hub Fleet CMS</span>
            </NavLink>
            <NavLink to="/admin/users" style={getAdminRailStyle} onClick={onItemClick}>
              <Users size={16} />
              <span>Drivers & Admins</span>
            </NavLink>
            <NavLink to="/admin/billing" style={getAdminRailStyle} onClick={onItemClick}>
              <FileText size={16} />
              <span>Billing Audit</span>
            </NavLink>
            <NavLink to="/admin/tariffs" style={getAdminRailStyle} onClick={onItemClick}>
              <TrendingUp size={16} />
              <span>Tariff Management</span>
            </NavLink>
            <NavLink to="/admin/energy" style={getAdminRailStyle} onClick={onItemClick}>
              <Activity size={16} />
              <span>Energy Monitoring</span>
            </NavLink>
            <NavLink to="/admin/error-lab" style={getAdminRailStyle} onClick={onItemClick}>
              <ShieldAlert size={16} />
              <span>Error Lab</span>
            </NavLink>
            <NavLink to="/admin/verification" style={getAdminRailStyle} onClick={onItemClick}>
              <CheckCircle2 size={16} />
              <span>Verification</span>
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/stations" style={getRailLinkStyle} onClick={onItemClick}>
              <MapPin size={16} />
              <span>Station Atlas</span>
            </NavLink>
            <NavLink to="/cockpit" style={getRailLinkStyle} onClick={onItemClick}>
              <Activity size={16} />
              <span style={{ flex: 1 }}>Live Cockpit</span>
              {activeSession && (activeSession.status === 'CHARGING' || activeSession.status === 'RESERVED') && (
                <span style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#0d9488',
                  boxShadow: '0 0 8px #0d9488',
                }} />
              )}
            </NavLink>
            <NavLink to="/sessions" style={getRailLinkStyle} onClick={onItemClick}>
              <Cpu size={16} />
              <span>My Sessions</span>
            </NavLink>
            <NavLink to="/billing" style={getRailLinkStyle} onClick={onItemClick}>
              <FileText size={16} />
              <span>Invoices & Billing</span>
            </NavLink>
            <a
              href="/#trip-planner"
              onClick={onItemClick}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 14px',
                borderRadius: '10px',
                fontSize: '0.88rem',
                fontWeight: 500,
                color: '#a1a1aa',
                textDecoration: 'none',
              }}
            >
              <Navigation size={16} color="#ff5a1f" />
              <span>Highway Planner</span>
            </a>
          </>
        )
      ) : (
        <>
          <a
            href="/#trip-planner"
            onClick={onItemClick}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 14px',
              borderRadius: '10px',
              fontSize: '0.88rem',
              fontWeight: 500,
              color: '#a1a1aa',
              textDecoration: 'none',
            }}
          >
            <Navigation size={16} color="#ff5a1f" />
            <span>Highway Planner</span>
          </a>
          <a
            href="/#calculator"
            onClick={onItemClick}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 14px',
              borderRadius: '10px',
              fontSize: '0.88rem',
              fontWeight: 500,
              color: '#a1a1aa',
              textDecoration: 'none',
            }}
          >
            <Zap size={16} color="#0d9488" />
            <span>Range & Savings</span>
          </a>
          <a
            href="/#solutions"
            onClick={onItemClick}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 14px',
              borderRadius: '10px',
              fontSize: '0.88rem',
              fontWeight: 500,
              color: '#a1a1aa',
              textDecoration: 'none',
            }}
          >
            <Cpu size={16} />
            <span>Hardware Suite</span>
          </a>
          <a
            href="/#lifestyle"
            onClick={onItemClick}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px 14px',
              borderRadius: '10px',
              fontSize: '0.88rem',
              fontWeight: 500,
              color: '#a1a1aa',
              textDecoration: 'none',
            }}
          >
            <Radio size={16} />
            <span>Charging Lifestyle</span>
          </a>
        </>
      )}
    </div>
  );

  return (
    <>
      {/* DESKTOP LEFT COMMAND RAIL */}
      <aside className="vg-sidebar">
        <div style={{ padding: '22px 18px' }}>
          {/* Brand */}
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              textDecoration: 'none',
              paddingBottom: '20px',
              marginBottom: '16px',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #ff5a1f 0%, #f59e0b 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(255, 90, 31, 0.45)',
              flexShrink: 0,
            }}>
              <Zap size={21} color="#ffffff" fill="#ffffff" />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, color: '#ffffff', lineHeight: 1.1 }}>
                VOLT<span style={{ color: '#ff5a1f' }}>GRID</span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.64rem', color: '#71717a', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                {isAdmin ? 'OPERATOR CONSOLE' : 'ENERGY MESH v2'}
              </div>
            </div>
          </Link>

          {/* Navigation Links */}
          {renderNavItems()}
        </div>

        {/* Bottom Profile & Actions */}
        <div style={{
          padding: '16px 18px 22px',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}>
          {isAuthenticated ? (
            <>
              <button
                onClick={() => setShowCertModal(true)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '9px 12px',
                  borderRadius: '10px',
                  background: 'rgba(13, 148, 136, 0.14)',
                  border: '1px solid rgba(13, 148, 136, 0.35)',
                  color: '#2dd4bf',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                <Award size={15} />
                <span>Clean Energy Certificate</span>
              </button>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
                padding: '10px 12px',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: isAdmin ? '#0d9488' : '#ff5a1f',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff',
                    flexShrink: 0,
                  }}>
                    <User size={16} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: '#ffffff',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}>
                      {user?.name || user?.fullName || user?.username || 'Pulluru Sathvik'}
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: '#a1a1aa' }}>
                      {isAdmin ? 'GRID ADMIN' : 'EV DRIVER'}
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleSignOut}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#a1a1aa',
                    cursor: 'pointer',
                    padding: '4px',
                  }}
                  title="Sign Out"
                >
                  <LogOut size={16} />
                </button>
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Link
                to="/login"
                className="btn btn-primary"
                style={{ width: '100%', padding: '10px 14px', fontSize: '0.85rem' }}
              >
                <LogIn size={15} />
                <span>Sign In</span>
              </Link>
              <Link
                to="/register"
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '7px',
                  padding: '9px 14px',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  color: '#f4f2ee',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                <UserPlus size={15} />
                <span>Register</span>
              </Link>
            </div>
          )}
        </div>
      </aside>

      {/* MOBILE TOP HEADER & DRAWER */}
      <header className="vg-mobile-header">
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px',
        }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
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
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700, color: '#ffffff' }}>
              VOLT<span style={{ color: '#ff5a1f' }}>GRID</span>
            </span>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {onOpenEureka && (
              <button
                onClick={onOpenEureka}
                style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                  borderRadius: '8px',
                  padding: '7px 10px',
                  color: '#ffffff',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                <Network size={14} color={isLive ? '#2dd4bf' : '#ff5a1f'} />
                <span>Mesh</span>
              </button>
            )}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                borderRadius: '8px',
                padding: '7px',
                color: '#ffffff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div style={{
            padding: '12px 16px 20px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            background: '#111215',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}>
            {renderNavItems(() => setMenuOpen(false))}
            {isAuthenticated ? (
              <div style={{ display: 'flex', gap: '8px', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <button
                  onClick={() => { setShowCertModal(true); setMenuOpen(false); }}
                  className="btn btn-cyan"
                  style={{ flex: 1, padding: '9px 12px', fontSize: '0.82rem' }}
                >
                  <Award size={15} />
                  <span>Eco Cert</span>
                </button>
                <button
                  onClick={handleSignOut}
                  className="btn btn-danger"
                  style={{ padding: '9px 14px', fontSize: '0.82rem' }}
                >
                  <LogOut size={15} />
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: '8px', paddingTop: '8px' }}>
                <Link to="/login" onClick={() => setMenuOpen(false)} className="btn btn-primary" style={{ flex: 1 }}>
                  Sign In
                </Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="btn btn-outline" style={{ flex: 1 }}>
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </header>

      {showCertModal && (
        <CleanEnergyCertificateModal
          isOpen={showCertModal}
          onClose={() => setShowCertModal(false)}
          user={user}
        />
      )}
    </>
  );
};
