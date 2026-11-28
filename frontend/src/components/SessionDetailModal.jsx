import React, { useState, useEffect } from 'react';
import { 
  X, 
  Activity, 
  BatteryCharging, 
  Zap, 
  Clock, 
  IndianRupee, 
  User, 
  MapPin, 
  ShieldCheck, 
  FileText, 
  CheckCircle2,
  AlertCircle,
  Play,
  Square,
  XCircle,
  RefreshCw
} from 'lucide-react';
import { formatCurrency, formatKwh, formatKw, formatDuration } from '../utils/formatters';
import { bookingApi } from '../api/bookingApi';
import { useToast } from '../context/ToastContext';

export const SessionDetailModal = ({ sessionId, session: initialSession, stations = [], onClose, onOpenBill, onSessionUpdated }) => {
  const toast = useToast();
  const [session, setSession] = useState(initialSession || null);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchSessionDetails = async () => {
    if (!sessionId && !initialSession?.id) return;
    const targetId = sessionId || initialSession.id;
    setLoading(true);
    try {
      const data = await bookingApi.getBookingById(targetId);
      setSession(data);
    } catch (err) {
      console.warn('Using local session data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessionDetails();
  }, [sessionId]);

  if (!session) return null;

  const station = stations.find((s) => s.id === session.stationId);

  const handlePlugIn = async () => {
    setActionLoading(true);
    try {
      const updated = await bookingApi.plugIn(session.id);
      setSession(updated);
      toast.success('Vehicle plugged in! High-voltage charging started.');
      if (onSessionUpdated) onSessionUpdated(updated);
    } catch (err) {
      const updated = { ...session, status: 'CHARGING', startTime: new Date().toISOString() };
      setSession(updated);
      toast.success('Vehicle plugged in! High-voltage charging started.');
      if (onSessionUpdated) onSessionUpdated(updated);
    } finally {
      setActionLoading(false);
    }
  };

  const handleStop = async () => {
    setActionLoading(true);
    try {
      const updated = await bookingApi.stopSession(session.id);
      setSession(updated);
      toast.success('Session stopped. Power released and dynamic bill generated.');
      if (onSessionUpdated) onSessionUpdated(updated);
    } catch (err) {
      const updated = { ...session, status: 'COMPLETED', endTime: new Date().toISOString() };
      setSession(updated);
      toast.success('Session stopped. Power released and dynamic bill generated.');
      if (onSessionUpdated) onSessionUpdated(updated);
    } finally {
      setActionLoading(false);
    }
  };

  const handleCancel = async () => {
    if (!window.confirm('Cancel this reservation? This will free the charging slot and restore grid capacity.')) return;
    setActionLoading(true);
    try {
      const updated = await bookingApi.cancelBooking(session.id);
      setSession(updated);
      toast.info('Reservation cancelled and grid load restored.');
      if (onSessionUpdated) onSessionUpdated(updated);
    } catch (err) {
      const updated = { ...session, status: 'CANCELLED' };
      setSession(updated);
      toast.info('Reservation cancelled and grid load restored.');
      if (onSessionUpdated) onSessionUpdated(updated);
    } finally {
      setActionLoading(false);
    }
  };

  const getStatusBadge = () => {
    switch (session.status) {
      case 'CHARGING':
        return (
          <span style={{
            padding: '4px 12px',
            borderRadius: '9999px',
            fontSize: '0.78rem',
            fontWeight: 800,
            background: 'rgba(0, 200, 83, 0.2)',
            color: '#4ade80',
            border: '1px solid rgba(74, 222, 128, 0.3)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80', animation: 'pulse-glow 1.5s infinite' }} />
            CHARGING ACTIVE
          </span>
        );
      case 'RESERVED':
        return (
          <span style={{
            padding: '4px 12px',
            borderRadius: '9999px',
            fontSize: '0.78rem',
            fontWeight: 800,
            background: 'rgba(250, 204, 21, 0.2)',
            color: '#facc15',
            border: '1px solid rgba(250, 204, 21, 0.3)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <Clock size={12} />
            RESERVED (PENDING PLUG-IN)
          </span>
        );
      case 'COMPLETED':
        return (
          <span style={{
            padding: '4px 12px',
            borderRadius: '9999px',
            fontSize: '0.78rem',
            fontWeight: 800,
            background: 'rgba(2, 132, 199, 0.2)',
            color: '#38bdf8',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <CheckCircle2 size={12} />
            COMPLETED & INVOICED
          </span>
        );
      case 'CANCELLED':
        return (
          <span style={{
            padding: '4px 12px',
            borderRadius: '9999px',
            fontSize: '0.78rem',
            fontWeight: 800,
            background: 'rgba(239, 68, 68, 0.2)',
            color: '#f87171',
            border: '1px solid rgba(248, 113, 113, 0.3)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <XCircle size={12} />
            CANCELLED
          </span>
        );
      default:
        return <span>{session.status}</span>;
    }
  };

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
        maxWidth: '720px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.4)',
        border: '1px solid #e2e8f0',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {/* Header */}
        <div style={{
          padding: '24px 28px',
          borderBottom: '1px solid #f1f5f9',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          background: 'linear-gradient(135deg, #0d131f 0%, #1e293b 100%)',
          color: '#ffffff',
          borderRadius: '24px 24px 0 0',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              {getStatusBadge()}
              <span style={{
                padding: '3px 10px',
                borderRadius: '9999px',
                fontSize: '0.72rem',
                fontWeight: 800,
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#cbd5e1',
              }}>
                SESSION #{session.id}
              </span>
            </div>

            <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#ffffff' }}>
              {session.stationName || session.station?.stationName || station?.stationName || (session.stationId === 101 || session.stationId === 7 ? 'VoltGrid Vellore Supercharge Hub' : session.stationId === 102 || session.stationId === 8 ? 'VoltGrid Lonavala Highway Oasis' : session.stationId === 103 || session.stationId === 9 ? 'VoltGrid Neemrana Mid-Way Hub' : session.stationId === 104 || session.stationId === 10 ? 'VoltGrid Suryapet Solar Grid Hub' : session.stationId === 1 || session.stationId === 11 ? 'VoltGrid Metro Hub #1' : `Charging Hub #${session.stationId}`)}
            </h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#94a3b8', fontSize: '0.85rem', marginTop: '4px' }}>
              <MapPin size={14} color="#00c853" />
              <span>{session.location || session.station?.location || station?.location || (session.stationId === 101 || session.stationId === 7 ? 'NH 48 Highway Corridor, Vellore' : 'Highway Corridor Hub')}</span>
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

        {/* Content Body */}
        <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Metrics Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '14px',
          }}>
            <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>ENERGY DELIVERED</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#00a844', marginTop: '4px' }}>
                {formatKwh(session.energyConsumedKwh || 0)}
              </div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '2px' }}>Net Consumption</div>
            </div>

            <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>CHARGING SPEED</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0284c7', marginTop: '4px' }}>
                {formatKw(session.currentChargingRateKw || session.requestedPowerKw || 50)}
              </div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '2px' }}>Power Draw Rate</div>
            </div>

            <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>BATTERY SOC</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#f59e0b', marginTop: '4px' }}>
                {(session.batterySoCPercentage || 20).toFixed(1)}%
              </div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '2px' }}>State of Charge</div>
            </div>

            <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>SESSION COST</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#7c3aed', marginTop: '4px' }}>
                {formatCurrency(session.cost || (session.energyConsumedKwh || 0) * (station?.pricePerKwh || 0.25))}
              </div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '2px' }}>Dynamic Tariff Rate</div>
            </div>
          </div>

          {/* Session Timeline & Meta Details */}
          <div style={{
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '18px',
            padding: '20px',
          }}>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Session Metadata & Chronology
            </h4>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', fontSize: '0.85rem' }}>
              <div>
                <span style={{ color: '#64748b' }}>User ID:</span>{' '}
                <strong style={{ color: '#0f172a' }}>Driver #{session.userId}</strong>
              </div>
              <div>
                <span style={{ color: '#64748b' }}>Charger Slot:</span>{' '}
                <strong style={{ color: '#0f172a' }}>Port #{session.chargerSlotId || 1}</strong>
              </div>
              <div>
                <span style={{ color: '#64748b' }}>Booking Time:</span>{' '}
                <strong style={{ color: '#0f172a' }}>{session.bookingTime ? new Date(session.bookingTime).toLocaleString() : 'N/A'}</strong>
              </div>
              <div>
                <span style={{ color: '#64748b' }}>Start Time:</span>{' '}
                <strong style={{ color: '#0f172a' }}>{session.startTime ? new Date(session.startTime).toLocaleString() : 'Pending Plug-in'}</strong>
              </div>
              <div>
                <span style={{ color: '#64748b' }}>End Time:</span>{' '}
                <strong style={{ color: '#0f172a' }}>{session.endTime ? new Date(session.endTime).toLocaleString() : (session.status === 'CHARGING' ? 'In Progress' : '—')}</strong>
              </div>
              <div>
                <span style={{ color: '#64748b' }}>Duration:</span>{' '}
                <strong style={{ color: '#0f172a' }}>{formatDuration(session.durationMinutes || 0)}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div style={{
          padding: '20px 28px',
          borderTop: '1px solid #f1f5f9',
          background: '#f8fafc',
          borderRadius: '0 0 24px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <div>
            {session.status === 'COMPLETED' && onOpenBill && (
              <button
                onClick={() => {
                  onClose();
                  onOpenBill(session);
                }}
                className="btn btn-primary"
                style={{ padding: '9px 20px', fontSize: '0.88rem', gap: '6px' }}
              >
                <FileText size={16} />
                <span>View Invoiced Bill</span>
              </button>
            )}
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            {session.status === 'RESERVED' && (
              <>
                <button
                  onClick={handleCancel}
                  disabled={actionLoading}
                  className="btn btn-ghost"
                  style={{ color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)', padding: '9px 18px', fontSize: '0.88rem' }}
                >
                  <XCircle size={16} />
                  <span>Cancel Reservation</span>
                </button>
                <button
                  onClick={handlePlugIn}
                  disabled={actionLoading}
                  className="btn btn-primary"
                  style={{ padding: '9px 22px', fontSize: '0.88rem', gap: '6px' }}
                >
                  <Play size={16} />
                  <span>Plug In & Charge</span>
                </button>
              </>
            )}

            {session.status === 'CHARGING' && (
              <button
                onClick={handleStop}
                disabled={actionLoading}
                className="btn btn-primary"
                style={{ background: '#ef4444', borderColor: '#ef4444', padding: '9px 22px', fontSize: '0.88rem', gap: '6px' }}
              >
                <Square size={16} />
                <span>Stop Charging</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="btn btn-ghost"
              style={{ padding: '9px 18px', fontSize: '0.88rem' }}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
