import React from 'react';
import { GridLoadMonitor } from '../components/GridLoadMonitor';
import { Gauge, Zap, Shield } from 'lucide-react';

export const AdminGridPage = ({ stations, onStationUpdated, onRefresh }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div>
        <div className="badge badge-purple" style={{ marginBottom: '8px' }}>
          <Gauge size={13} />
          <span>GRID COMMAND CENTER</span>
        </div>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 900, color: '#0f172a' }}>
          Nationwide Grid Balancer & Telemetry
        </h1>
        <p style={{ color: '#64748b', fontSize: '1rem', marginTop: '4px' }}>
          Real-time transformer capacity tracking, atomic load allocation, and peak demand stabilization.
        </p>
      </div>

      <GridLoadMonitor
        stations={stations}
        onStationUpdated={onStationUpdated}
        onRefresh={onRefresh}
      />
    </div>
  );
};
