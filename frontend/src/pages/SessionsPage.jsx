import React from 'react';
import { BookingsList } from '../components/BookingsList';
import { Cpu, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const SessionsPage = ({ 
  bookings, 
  stations, 
  onSelectSession, 
  onInspectSession,
  onOpenBill, 
  onBookingCancelled 
}) => {
  const navigate = useNavigate();

  const handleCockpitSelect = (session) => {
    onSelectSession(session);
    navigate('/cockpit');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div>
        <div className="badge badge-green" style={{ marginBottom: '8px' }}>
          <Zap size={13} />
          <span>EV Telemetry & Charging Sessions</span>
        </div>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 900, color: '#0f172a' }}>
          My EV Charging Sessions
        </h1>
        <p style={{ color: '#64748b', fontSize: '1rem', marginTop: '4px' }}>
          Review reservation history, inspect port telemetry, manage active charging sessions, and cancel reservations.
        </p>
      </div>

      <BookingsList
        bookings={bookings}
        stations={stations}
        onSelectSession={handleCockpitSelect}
        onInspectSession={onInspectSession}
        onOpenBill={onOpenBill}
        onBookingCancelled={onBookingCancelled}
      />
    </div>
  );
};
