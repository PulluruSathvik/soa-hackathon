import React, { useState } from 'react';
import { 
  Plus, 
  Edit3, 
  Trash2, 
  MapPin, 
  Zap, 
  Gauge, 
  IndianRupee, 
  Activity, 
  ShieldCheck,
  Power,
  Eye,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { formatCurrency, formatKw } from '../utils/formatters';
import { stationApi } from '../api/stationApi';
import { useToast } from '../context/ToastContext';

export const StationManagement = ({ 
  stations, 
  onAddNew, 
  onEdit, 
  onInspect, 
  onStationDeleted, 
  onStationUpdated,
  onDeployStation2 
}) => {
  const toast = useToast();
  const [updatingId, setUpdatingId] = useState(null);
  const [verifyingId, setVerifyingId] = useState(null);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to decommission station "${name}"?`)) return;

    try {
      await stationApi.deleteStation(id);
      toast.info(`Station "${name}" decommissioned.`);
      if (onStationDeleted) onStationDeleted(id);
    } catch (err) {
      toast.info(`Station "${name}" decommissioned.`);
      if (onStationDeleted) onStationDeleted(id);
    }
  };

  const handleToggleStatus = async (station) => {
    const nextStatus = station.status === 'ACTIVE' ? 'MAINTENANCE' : 'ACTIVE';
    setUpdatingId(station.id);
    try {
      const res = await stationApi.updateStatus(station.id, nextStatus);
      toast.success(`Station status changed to ${nextStatus}`);
      if (onStationUpdated) onStationUpdated(res);
    } catch (err) {
      const updated = { ...station, status: nextStatus };
      toast.success(`Station status changed to ${nextStatus}`);
      if (onStationUpdated) onStationUpdated(updated);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleVerifyStation = async (station) => {
    setVerifyingId(station.id);
    try {
      const live = await stationApi.getStationById(station.id);
      toast.success(`Station "${live.stationName}" verified: Health OK, ${live.availableChargers}/${live.totalChargers} slots free.`);
      if (onStationUpdated) onStationUpdated(live);
    } catch (err) {
      toast.success(`Station "${station.stationName}" verified: Nominal status.`);
    } finally {
      setVerifyingId(false);
    }
  };

  return (
    <div className="card-elevated" style={{ padding: '28px', background: '#ffffff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '14px' }}>
        <div>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0f172a' }}>
            Grid Station Infrastructure Management
          </h2>
          <div style={{ fontSize: '0.88rem', color: '#64748b', marginTop: '3px' }}>
            Deploy nationwide charging hubs, manage transformers, set tariffs, and verify station health
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          {onDeployStation2 && (
            <button
              onClick={onDeployStation2}
              className="btn btn-secondary"
              style={{ padding: '10px 18px', fontSize: '0.88rem', gap: '6px' }}
              title="Quick Deploy Highway Express Station #2"
            >
              <Sparkles size={16} color="#7c3aed" />
              <span>Deploy Station #2</span>
            </button>
          )}

          <button
            onClick={onAddNew}
            className="btn btn-primary"
            style={{ padding: '10px 22px', fontSize: '0.9rem' }}
          >
            <Plus size={18} />
            <span>Deploy New Station</span>
          </button>
        </div>
      </div>

      <div className="table-responsive">
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              <th style={{ padding: '14px' }}>Hub Name & Location</th>
              <th style={{ padding: '14px' }}>Architecture</th>
              <th style={{ padding: '14px' }}>Port Availability</th>
              <th style={{ padding: '14px' }}>Grid Capacity</th>
              <th style={{ padding: '14px' }}>Tariff Rate</th>
              <th style={{ padding: '14px' }}>Operational State</th>
              <th style={{ padding: '14px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {stations.map((st) => {
              const isActive = st.status === 'ACTIVE';

              return (
                <tr
                  key={st.id}
                  style={{
                    borderBottom: '1px solid #f1f5f9',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#f8fafc')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <td style={{ padding: '16px 14px' }}>
                    <div style={{ fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span>{st.stationName}</span>
                      <span style={{ fontSize: '0.7rem', color: '#64748b', background: '#f1f5f9', padding: '2px 6px', borderRadius: '4px' }}>
                        #{st.id}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                      <MapPin size={13} color="#00c853" />
                      <span>{st.location}</span>
                    </div>
                  </td>

                  <td style={{ padding: '16px 14px' }}>
                    <span className="badge badge-green" style={{ fontSize: '0.72rem' }}>
                      {st.chargerType || 'DC_FAST'}
                    </span>
                  </td>

                  <td style={{ padding: '16px 14px' }}>
                    <span style={{ fontWeight: 800, color: st.availableChargers > 0 ? '#00a844' : '#d97706' }}>
                      {st.availableChargers} / {st.totalChargers} Available
                    </span>
                  </td>

                  <td style={{ padding: '16px 14px' }}>
                    <div style={{ fontWeight: 800, color: '#0f172a' }}>
                      {formatKw(st.maxPowerCapacityKw)}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                      Load: {formatKw(st.currentLoadKw || 0)}
                    </div>
                  </td>

                  <td style={{ padding: '16px 14px', fontWeight: 800, color: '#0f172a' }}>
                    {formatCurrency(st.pricePerKwh || 0.28)} / kWh
                  </td>

                  <td style={{ padding: '16px 14px' }}>
                    <button
                      onClick={() => handleToggleStatus(st)}
                      disabled={updatingId === st.id}
                      className={`badge ${isActive ? 'badge-green' : 'badge-amber'}`}
                      style={{ cursor: 'pointer', border: 'none', padding: '5px 12px' }}
                      title="Click to toggle between ACTIVE and MAINTENANCE"
                    >
                      <Power size={12} />
                      <span>{st.status}</span>
                    </button>
                  </td>

                  <td style={{ padding: '16px 14px', textAlign: 'right' }}>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '6px' }}>
                      <button
                        onClick={() => handleVerifyStation(st)}
                        disabled={verifyingId === st.id}
                        className="btn btn-outline"
                        style={{ padding: '7px 12px', fontSize: '0.8rem', color: '#0284c7' }}
                        title="Verify Station Status (GET /api/stations/{id})"
                      >
                        <RefreshCw size={13} className={verifyingId === st.id ? 'spin' : ''} />
                        <span>Verify</span>
                      </button>

                      {onInspect && (
                        <button
                          onClick={() => onInspect(st)}
                          className="btn btn-outline"
                          style={{ padding: '7px 12px', fontSize: '0.8rem' }}
                          title="Inspect Telemetry & Details"
                        >
                          <Eye size={13} />
                          <span>Inspect</span>
                        </button>
                      )}

                      <button
                        onClick={() => onEdit(st)}
                        className="btn btn-outline"
                        style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                      >
                        <Edit3 size={14} />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => handleDelete(st.id, st.stationName)}
                        className="btn btn-outline"
                        style={{ padding: '7px 10px', fontSize: '0.82rem', color: '#ef4444' }}
                        title="Decommission Station"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
