import React from 'react';
import { LiveSessionTracker } from '../components/LiveSessionTracker';
import { StationCard } from '../components/StationCard';
import { Activity, Zap, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CockpitPage = ({ session, stations, onSessionUpdated, onOpenBill, onReserve }) => {
  const activeStation = session && stations.find((s) => s.id === session.stationId);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div className="badge badge-green" style={{ marginBottom: '8px' }}>
            <Activity size={13} />
            <span>REAL-TIME COCKPIT TELEMETRY</span>
          </div>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 900, color: '#0f172a' }}>
            Live Vehicle Charging Cockpit
          </h1>
          <p style={{ color: '#64748b', fontSize: '1rem', marginTop: '4px' }}>
            Monitor live battery State-of-Charge (SoC %), wattage draw rates, delivered energy, and active session lifecycle.
          </p>
        </div>

        <Link to="/stations" className="btn btn-outline" style={{ padding: '10px 20px', fontSize: '0.9rem', fontWeight: 700 }}>
          <span>Explore All Stations</span>
          <ArrowRight size={15} />
        </Link>
      </div>

      <LiveSessionTracker
        session={session}
        station={activeStation}
        stations={stations}
        onSessionUpdated={onSessionUpdated}
        onOpenBill={onOpenBill}
      />

      {/* Suggested Stations if session is idle or completed */}
      {(!session || session.status === 'COMPLETED') && (
        <div style={{ marginTop: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0f172a' }}>
              Available Charging Hubs Near You
            </h3>
            <Link to="/stations" className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
              <span>View All Stations</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
            gap: '24px',
          }}>
            {stations.slice(0, 3).map((st) => (
              <StationCard key={st.id} station={st} onReserve={onReserve} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

