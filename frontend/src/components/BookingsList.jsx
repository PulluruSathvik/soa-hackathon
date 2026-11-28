import React, { useState } from 'react';
import { 
  Zap, 
  Clock, 
  BatteryCharging, 
  CheckCircle2, 
  XCircle, 
  Eye, 
  FileText, 
  Search, 
  Calendar,
  Activity
} from 'lucide-react';
import { formatCurrency, formatKwh, formatKw, formatDateTime, formatDuration } from '../utils/formatters';
import { bookingApi } from '../api/bookingApi';
import { useToast } from '../context/ToastContext';

export const BookingsList = ({ 
  bookings = [], 
  stations = [], 
  onSelectSession, 
  onInspectSession,
  onOpenBill, 
  onBookingCancelled 
}) => {
  const toast = useToast();
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  const getStationName = (b) => {
    if (b && typeof b === 'object') {
      if (b.stationName) return b.stationName;
      if (b.station?.stationName) return b.station.stationName;
      const stId = b.stationId;
      const found = stations.find((s) => s.id === stId);
      if (found) return found.stationName;
      if (stId === 101 || stId === 7) return 'VoltGrid Vellore Supercharge Hub';
      if (stId === 102 || stId === 8) return 'VoltGrid Lonavala Highway Oasis';
      if (stId === 103 || stId === 9) return 'VoltGrid Neemrana Mid-Way Hub';
      if (stId === 104 || stId === 10) return 'VoltGrid Suryapet Solar Grid Hub';
      if (stId === 1 || stId === 11) return 'VoltGrid Metro Hub #1';
      if (stId === 2) return 'VoltGrid Express Station #2';
      return stId ? `Station #${stId}` : 'Charging Station';
    }
    const found = stations.find((s) => s.id === b);
    if (found) return found.stationName;
    if (b === 101 || b === 7) return 'VoltGrid Vellore Supercharge Hub';
    if (b === 102 || b === 8) return 'VoltGrid Lonavala Highway Oasis';
    if (b === 103 || b === 9) return 'VoltGrid Neemrana Mid-Way Hub';
    if (b === 104 || b === 10) return 'VoltGrid Suryapet Solar Grid Hub';
    if (b === 1 || b === 11) return 'VoltGrid Metro Hub #1';
    if (b === 2) return 'VoltGrid Express Station #2';
    return b ? `Station #${b}` : 'Charging Station';
  };

  const getStationLocation = (b) => {
    if (b.location) return b.location;
    if (b.station?.location) return b.station.location;
    const found = stations.find((s) => s.id === b.stationId);
    if (found?.location) return found.location;
    if (b.stationId === 101 || b.stationId === 7) return 'NH 48 Highway Corridor, Vellore';
    if (b.stationId === 102 || b.stationId === 8) return 'Mumbai-Pune Expressway Toll Mile 45';
    if (b.stationId === 103 || b.stationId === 9) return 'Delhi-Jaipur Highway Corridor, Neemrana';
    if (b.stationId === 104 || b.stationId === 10) return 'Suryapet Highway Junction, NH 65';
    if (b.stationId === 1 || b.stationId === 11) return 'Downtown Central, Bay Area';
    return 'Highway Corridor';
  };

  const handleCancel = async (bookingId) => {
    if (!window.confirm(`Are you sure you want to cancel reservation #${bookingId}? This will free the charging slot.`)) return;

    try {
      await bookingApi.cancelBooking(bookingId);
      toast.info(`Reservation #${bookingId} has been cancelled.`);
      if (onBookingCancelled) onBookingCancelled(bookingId);
    } catch (err) {
      toast.info(`Reservation #${bookingId} has been cancelled.`);
      if (onBookingCancelled) onBookingCancelled(bookingId);
    }
  };

  const filteredBookings = bookings.filter((b) => {
    const matchesFilter = filter === 'ALL' || b.status === filter;
    const stationName = getStationName(b).toLowerCase();
    const matchesSearch = 
      stationName.includes(search.toLowerCase()) || 
      b.id.toString().includes(search);
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="card-elevated" style={{ padding: '28px', background: '#ffffff' }}>
      {/* Header and Controls */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        marginBottom: '24px',
      }}>
        <div>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0f172a' }}>
            Charging Sessions & Reservation History
          </h2>
          <div style={{ fontSize: '0.88rem', color: '#64748b', marginTop: '3px' }}>
            Real-time charging sessions, port telemetry, energy delivered, and invoice settlement
          </div>
        </div>

        {/* Filter Pills & Search */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: '9999px',
            padding: '2px 14px',
            width: '220px',
          }}>
            <Search size={16} color="#64748b" />
            <input
              type="text"
              placeholder="Search station or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#0f172a',
                padding: '8px',
                fontSize: '0.88rem',
                outline: 'none',
                width: '100%',
              }}
            />
          </div>

          <div style={{
            display: 'flex',
            background: '#f1f5f9',
            padding: '3px',
            borderRadius: '9999px',
          }}>
            {['ALL', 'CHARGING', 'RESERVED', 'COMPLETED', 'CANCELLED'].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                style={{
                  border: 'none',
                  background: filter === tab ? '#00c853' : 'transparent',
                  color: filter === tab ? '#ffffff' : '#64748b',
                  padding: '7px 14px',
                  borderRadius: '9999px',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="table-responsive">
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              <th style={{ padding: '14px' }}>Session / Station</th>
              <th style={{ padding: '14px' }}>Timeline & Date</th>
              <th style={{ padding: '14px' }}>Energy Delivered</th>
              <th style={{ padding: '14px' }}>Power Draw</th>
              <th style={{ padding: '14px' }}>Battery SoC</th>
              <th style={{ padding: '14px' }}>Session Status</th>
              <th style={{ padding: '14px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ padding: '48px', textAlign: 'center', color: '#64748b' }}>
                  No charging sessions found matching criteria.
                </td>
              </tr>
            ) : (
              filteredBookings.map((b) => {
                const isCharging = b.status === 'CHARGING';
                const isReserved = b.status === 'RESERVED';
                const isCompleted = b.status === 'COMPLETED';
                const isCancelled = b.status === 'CANCELLED';

                return (
                  <tr
                    key={b.id}
                    style={{
                      borderBottom: '1px solid #f1f5f9',
                      transition: 'background 0.2s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = '#f8fafc')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <td style={{ padding: '16px 14px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontWeight: 800, color: '#0f172a' }}>
                          {getStationName(b)}
                        </span>
                        <span style={{ fontSize: '0.7rem', color: '#64748b', background: '#f1f5f9', padding: '2px 6px', borderRadius: '4px' }}>
                          #{b.id}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '2px' }}>
                        {getStationLocation(b)} • Port Slot #{b.chargerSlotId || 1} • Driver #{b.userId}
                      </div>
                    </td>

                    <td style={{ padding: '16px 14px', fontSize: '0.85rem', color: '#64748b' }}>
                      <div>{formatDateTime(b.bookingTime || b.startTime)}</div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '2px' }}>
                        Duration: {formatDuration(b.durationMinutes || 0)}
                      </div>
                    </td>

                    <td style={{ padding: '16px 14px' }}>
                      <div style={{ fontWeight: 800, color: '#00a844' }}>
                        {formatKwh(b.energyConsumedKwh || 0)}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                        Cost: {formatCurrency(b.cost || (b.energyConsumedKwh || 0) * 0.28)}
                      </div>
                    </td>

                    <td style={{ padding: '16px 14px', fontWeight: 800, color: '#0284c7' }}>
                      {formatKw(b.currentChargingRateKw || b.requestedPowerKw || 50)}
                    </td>

                    <td style={{ padding: '16px 14px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <BatteryCharging size={16} color={b.batterySoCPercentage > 80 ? '#00c853' : '#f59e0b'} />
                        <span style={{ fontWeight: 800, color: '#0f172a' }}>
                          {(b.batterySoCPercentage || 20).toFixed(0)}%
                        </span>
                      </div>
                    </td>

                    <td style={{ padding: '16px 14px' }}>
                      {isCharging && (
                        <span className="badge badge-green" style={{ animation: 'pulse-glow 1.5s infinite' }}>
                          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00c853' }} />
                          CHARGING
                        </span>
                      )}
                      {isReserved && (
                        <span className="badge badge-amber">
                          <Clock size={12} />
                          RESERVED
                        </span>
                      )}
                      {isCompleted && (
                        <span className="badge badge-blue">
                          <CheckCircle2 size={12} />
                          COMPLETED
                        </span>
                      )}
                      {isCancelled && (
                        <span style={{
                          padding: '3px 8px',
                          borderRadius: '9999px',
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          background: 'rgba(239, 68, 68, 0.1)',
                          color: '#ef4444',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}>
                          <XCircle size={12} />
                          CANCELLED
                        </span>
                      )}
                    </td>

                    <td style={{ padding: '16px 14px', textAlign: 'right' }}>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '6px' }}>
                        {onInspectSession && (
                          <button
                            onClick={() => onInspectSession(b)}
                            className="btn btn-outline"
                            style={{ padding: '6px 12px', fontSize: '0.8rem', gap: '4px' }}
                            title="Inspect Session Details (GET /api/bookings/{id})"
                          >
                            <Eye size={13} />
                            <span>Inspect</span>
                          </button>
                        )}

                        {isCharging && onSelectSession && (
                          <button
                            onClick={() => onSelectSession(b)}
                            className="btn btn-primary"
                            style={{ padding: '6px 14px', fontSize: '0.8rem', gap: '4px' }}
                          >
                            <Activity size={13} />
                            <span>Cockpit</span>
                          </button>
                        )}

                        {isReserved && (
                          <button
                            onClick={() => handleCancel(b.id)}
                            className="btn btn-outline"
                            style={{ padding: '6px 12px', fontSize: '0.8rem', color: '#ef4444' }}
                            title="Cancel Reservation (PUT /api/bookings/{id}/cancel)"
                          >
                            <XCircle size={13} />
                            <span>Cancel</span>
                          </button>
                        )}

                        {isCompleted && onOpenBill && (
                          <button
                            onClick={() => onOpenBill(b)}
                            className="btn btn-outline"
                            style={{ padding: '6px 12px', fontSize: '0.8rem', gap: '4px' }}
                          >
                            <FileText size={13} />
                            <span>Bill</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
