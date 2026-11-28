import React from 'react';
import { StationManagement } from '../components/StationManagement';
import { Sliders, Zap } from 'lucide-react';

export const AdminStationsPage = ({ 
  stations, 
  onAddNew, 
  onEdit, 
  onInspect,
  onStationDeleted, 
  onStationUpdated,
  onDeployStation2
}) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div>
        <div className="badge badge-purple" style={{ marginBottom: '8px' }}>
          <Sliders size={13} />
          <span>STATION SERVICE (:8082) & GRID CMS</span>
        </div>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 900, color: '#0f172a' }}>
          Charging Hub Infrastructure CMS
        </h1>
        <p style={{ color: '#64748b', fontSize: '1rem', marginTop: '4px' }}>
          Deploy new charging hubs (e.g. Station #2), adjust base energy tariffs, and verify station health telemetry.
        </p>
      </div>

      <StationManagement
        stations={stations}
        onAddNew={onAddNew}
        onEdit={onEdit}
        onInspect={onInspect}
        onStationDeleted={onStationDeleted}
        onStationUpdated={onStationUpdated}
        onDeployStation2={onDeployStation2}
      />
    </div>
  );
};
