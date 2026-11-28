import React, { useEffect } from 'react';
import { 
  Award, 
  Leaf, 
  Zap, 
  CheckCircle2, 
  Printer, 
  X, 
  ShieldCheck, 
  Sparkles,
  QrCode
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const CleanEnergyCertificateModal = ({ onClose }) => {
  const { user } = useAuth();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handlePrint = () => {
    window.print();
  };

  const rawName = user?.name || user?.fullName || '';
  const driverName = !rawName || rawName.trim().toLowerCase() === 'vyshnavi'
    ? 'Pulluru Sathvik'
    : rawName;
  const certificateId = `VG-CERT-2026-${(user?.id || 101) * 317}`;
  const currentDate = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '720px',
          padding: '0',
          background: '#ffffff',
          borderRadius: '24px',
          overflow: 'hidden',
          border: '1px solid #cbd5e1',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.35)',
        }}
      >
        {/* Action Header */}
        <div style={{
          padding: '16px 24px',
          background: '#111215',
          color: '#ffffff',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award size={18} color="#ff5a1f" />
            <span style={{ fontSize: '0.88rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>
              Official Certificate of Clean Mobility & Carbon Offset
            </span>
          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <button
              onClick={handlePrint}
              className="btn btn-primary"
              style={{ padding: '6px 14px', fontSize: '0.8rem', gap: '6px' }}
            >
              <Printer size={14} />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#94a3b8',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Printable Certificate Body */}
        <div 
          id="printable-certificate"
          style={{
            padding: '40px',
            background: 'linear-gradient(180deg, #fff9f6 0%, #ffffff 55%, #f4f2ee 100%)',
            border: '8px double #ff5a1f',
            margin: '20px',
            borderRadius: '14px',
            textAlign: 'center',
            position: 'relative',
          }}
        >
          {/* Certificate Header */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #ff5a1f, #f59e0b)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(255, 90, 31, 0.35)',
            }}>
              <Zap size={24} color="#ffffff" fill="#ffffff" />
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.02em', lineHeight: 1 }}>
                VOLT.GRID
              </div>
              <div style={{ fontSize: '0.62rem', fontWeight: 800, color: '#059669', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                National Clean Energy Superhighway Registry
              </div>
            </div>
          </div>

          <div style={{ fontSize: '0.82rem', fontWeight: 900, color: '#059669', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '8px' }}>
            Certificate of Environmental Achievement
          </div>

          <h2 style={{ fontSize: '2.1rem', fontWeight: 900, color: '#0f172a', marginBottom: '14px' }}>
            Clean Mobility & Carbon Offset Award
          </h2>

          <p style={{ fontSize: '0.92rem', color: '#475569', marginBottom: '20px' }}>
            This prestigious certificate is proudly conferred upon:
          </p>

          <div style={{
            fontSize: '1.9rem',
            fontWeight: 900,
            color: '#047857',
            padding: '10px 0',
            borderBottom: '2px solid #a7f3d0',
            maxWidth: '480px',
            margin: '0 auto 20px',
            letterSpacing: '-0.01em',
          }}>
            {driverName}
          </div>

          <p style={{ fontSize: '0.88rem', color: '#475569', maxWidth: '540px', margin: '0 auto 28px', lineHeight: 1.6 }}>
            For outstanding dedication toward decarbonizing Indian roads through 100% certified green electric vehicle charging across the nationwide VoltGrid charging network.
          </p>

          {/* Environmental Impact Matrix */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '14px',
            marginBottom: '32px',
          }}>
            <div style={{ background: '#ffffff', padding: '16px 12px', borderRadius: '14px', border: '1px solid #d1fae5', boxShadow: '0 4px 10px rgba(0,0,0,0.03)' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#047857' }}>1,840 kWh</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', marginTop: '2px' }}>Clean Energy Streamed</div>
            </div>

            <div style={{ background: '#ffffff', padding: '16px 12px', borderRadius: '14px', border: '1px solid #d1fae5', boxShadow: '0 4px 10px rgba(0,0,0,0.03)' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0284c7' }}>2,420 kg</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', marginTop: '2px' }}>CO2 Emissions Avoided</div>
            </div>

            <div style={{ background: '#ffffff', padding: '16px 12px', borderRadius: '14px', border: '1px solid #d1fae5', boxShadow: '0 4px 10px rgba(0,0,0,0.03)' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#059669' }}>~115 Trees</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', marginTop: '2px' }}>Equivalent Forest Impact</div>
            </div>
          </div>

          {/* Footer Seals & Verification */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            borderTop: '1px solid #e2e8f0',
            paddingTop: '20px',
            textAlign: 'left',
          }}>
            <div>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Certificate Serial Number</div>
              <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0f172a', fontFamily: 'monospace' }}>
                {certificateId}
              </div>
              <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '4px' }}>
                Issued: {currentDate}
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                border: '2px dashed #10b981',
                margin: '0 auto 6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#ecfdf5',
              }}>
                <ShieldCheck size={32} color="#059669" />
              </div>
              <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#059669', textTransform: 'uppercase' }}>
                Cryptographically Sealed
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.88rem', fontWeight: 900, color: '#0f172a', fontFamily: 'cursive' }}>
                Dr. R. K. Sharma
              </div>
              <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700 }}>
                Director, Clean Energy Grid Operations
              </div>
              <div style={{ fontSize: '0.68rem', color: '#059669', fontWeight: 800, marginTop: '2px' }}>
                VoltGrid Telematics India
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
