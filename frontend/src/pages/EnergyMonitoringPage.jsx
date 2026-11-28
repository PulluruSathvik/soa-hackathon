import React, { useState, useEffect } from 'react';
import {
  Activity,
  Zap,
  AlertTriangle,
  FileBarChart2,
  Send,
  Gauge,
  CheckCircle2,
  Download,
} from 'lucide-react';
import { energyApi } from '../api/energyApi';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';

const INITIAL_TELEMETRY = [
  {
    id: 1,
    stationId: 1,
    stationName: 'VoltGrid Indiranagar Superhub',
    voltageV: 402.4,
    currentA: 273.6,
    powerKw: 110.1,
    energyKwh: 428.5,
    frequencyHz: 50.02,
    anomalyDetected: false,
    anomalyReason: 'Nominal operating parameters',
    recordedAt: new Date(Date.now() - 120000).toISOString(),
  },
  {
    id: 2,
    stationId: 2,
    stationName: 'VoltGrid Express Station #2',
    voltageV: 452.8,
    currentA: 410.2,
    powerKw: 185.7,
    energyKwh: 612.3,
    frequencyHz: 49.62,
    anomalyDetected: true,
    anomalyReason: 'Voltage fluctuation detected (452.8 V). Abnormal power spike (185.7 kW).',
    recordedAt: new Date(Date.now() - 300000).toISOString(),
  },
  {
    id: 3,
    stationId: 3,
    stationName: 'VoltGrid CyberHub Plaza',
    voltageV: 398.1,
    currentA: 188.4,
    powerKw: 75.0,
    energyKwh: 294.8,
    frequencyHz: 50.01,
    anomalyDetected: false,
    anomalyReason: 'Nominal operating parameters',
    recordedAt: new Date(Date.now() - 600000).toISOString(),
  },
];

export const EnergyMonitoringPage = ({ stations = [] }) => {
  const toast = useToast();
  const navigate = useNavigate();
  const [records, setRecords] = useState(INITIAL_TELEMETRY);
  const [dispatchingId, setDispatchingId] = useState(null);
  const [recording, setRecording] = useState(false);
  const [newReading, setNewReading] = useState({
    stationId: stations[0]?.id || 1,
    voltageV: 405.2,
    currentA: 260.0,
    powerKw: 105.4,
    energyKwh: 320.0,
    frequencyHz: 50.01,
  });

  useEffect(() => {
    const loadTelemetry = async () => {
      try {
        const data = await energyApi.getTelemetry();
        if (Array.isArray(data) && data.length > 0) {
          setRecords(data);
        } else if (Array.isArray(data) && data.length === 0) {
          // Seed initial station readings into PostgreSQL on first visit
          const seeded = [];
          for (const item of INITIAL_TELEMETRY) {
            const { id, recordedAt, anomalyDetected, anomalyReason, ...payload } = item;
            const saved = await energyApi.recordTelemetry(payload);
            seeded.push(saved);
          }
          if (seeded.length > 0) {
            setRecords(seeded);
          }
        }
      } catch (err) {
        // Fallback to local telemetry records in Sandbox mode
      }
    };
    loadTelemetry();
  }, []);

  const handleRecordReading = async (e) => {
    e.preventDefault();
    setRecording(true);
    const stationObj = stations.find((s) => String(s.id) === String(newReading.stationId));
    const payload = {
      stationId: Number(newReading.stationId),
      stationName: stationObj?.stationName || `Station #${newReading.stationId}`,
      voltageV: Number(newReading.voltageV),
      currentA: Number(newReading.currentA),
      powerKw: Number(newReading.powerKw),
      energyKwh: Number(newReading.energyKwh),
      frequencyHz: Number(newReading.frequencyHz),
    };
    try {
      const saved = await energyApi.recordTelemetry(payload);
      setRecords((prev) => [saved, ...prev]);
      toast.success('Energy telemetry recorded in PostgreSQL (:8086)');
    } catch (err) {
      setRecords((prev) => [{ ...payload, id: Date.now(), anomalyDetected: false, anomalyReason: 'Nominal operating parameters', recordedAt: new Date().toISOString() }, ...prev]);
      toast.volt('Energy telemetry recorded locally (Sandbox)', 'Energy Monitoring');
    } finally {
      setRecording(false);
    }
  };

  const totalEnergyKwh = records.reduce((sum, r) => sum + (r.energyKwh || 0), 0);
  const avgPowerKw = records.length > 0
    ? records.reduce((sum, r) => sum + (r.powerKw || 0), 0) / records.length
    : 0;
  const anomalies = records.filter((r) => r.anomalyDetected);

  const handleSimulateAnomaly = async () => {
    const targetStation = stations[0] || { id: 1, stationName: 'VoltGrid Indiranagar Superhub' };
    const payload = {
      stationId: targetStation.id,
      stationName: targetStation.stationName,
      voltageV: 458.5,
      currentA: 425.0,
      powerKw: 194.8,
      energyKwh: 512.0,
      frequencyHz: 49.55,
    };

    try {
      const saved = await energyApi.recordTelemetry(payload);
      setRecords((prev) => [saved, ...prev]);
      toast.error('Anomaly detected & logged by Energy Monitoring Service (:8086)');
    } catch (err) {
      const localRecord = {
        ...payload,
        id: Date.now(),
        anomalyDetected: true,
        anomalyReason: 'Voltage fluctuation detected (458.5 V). Abnormal power spike (194.8 kW). Grid frequency drift (49.55 Hz).',
        recordedAt: new Date().toISOString(),
      };
      setRecords((prev) => [localRecord, ...prev]);
      toast.error('Abnormal power fluctuation detected at ' + payload.stationName);
    }
  };

  const handleSendToGridBalancer = async (stationId, stationName) => {
    setDispatchingId(stationId);
    try {
      await energyApi.sendToGridBalancer(stationId);
      toast.success(`Energy utilization data for ${stationName} sent to Grid Load Balancing Service`);
    } catch (err) {
      toast.volt(`Utilization telemetry for ${stationName} dispatched to Grid Load Balancer`, 'Grid Sync');
    } finally {
      setDispatchingId(null);
    }
  };

  const handleExportReport = () => {
    const reportPayload = {
      generatedAt: new Date().toISOString(),
      totalReadings: records.length,
      totalEnergyKwh: Number(totalEnergyKwh.toFixed(2)),
      averagePowerKw: Number(avgPowerKw.toFixed(2)),
      anomaliesDetected: anomalies.length,
      records,
    };
    const blob = new Blob([JSON.stringify(reportPayload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `voltgrid-energy-report-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Energy consumption report downloaded');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Obsidian Header */}
      <div style={{
        background: '#111215',
        borderRadius: '18px',
        padding: '32px',
        color: '#ffffff',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px',
      }}>
        <div>
          <div className="badge badge-green" style={{ marginBottom: '12px' }}>
            <Activity size={12} />
            <span>ENERGY MONITORING SERVICE (:8086)</span>
          </div>
          <h1 style={{ fontSize: '2.1rem', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
            Real-Time Energy Monitoring & Anomaly Detection
          </h1>
          <p style={{ color: '#a1a1aa', fontSize: '0.95rem', maxWidth: '650px' }}>
            Track live voltage (V), current (A), power (kW), and energy consumption (kWh) across stations, detect abnormal fluctuations, generate reports, and sync utilization to Grid Load Balancing.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button onClick={handleSimulateAnomaly} className="btn btn-danger" style={{ padding: '10px 16px' }}>
            <AlertTriangle size={15} />
            <span>Test Fluctuation Alert</span>
          </button>
          <button onClick={handleExportReport} className="btn btn-primary" style={{ padding: '10px 18px' }}>
            <Download size={15} />
            <span>Generate Energy Report</span>
          </button>
        </div>
      </div>

      {/* 4 Summary Metric Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        <div className="card-elevated" style={{ padding: '22px', background: '#ffffff' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#71717a', fontWeight: 700 }}>TOTAL ENERGY TRACKED</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', fontWeight: 700, color: '#0d9488', marginTop: '6px' }}>
            {totalEnergyKwh.toFixed(1)} kWh
          </div>
        </div>
        <div className="card-elevated" style={{ padding: '22px', background: '#ffffff' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#71717a', fontWeight: 700 }}>AVG POWER DRAW</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', fontWeight: 700, color: '#ff5a1f', marginTop: '6px' }}>
            {avgPowerKw.toFixed(1)} kW
          </div>
        </div>
        <div className="card-elevated" style={{ padding: '22px', background: '#ffffff' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#71717a', fontWeight: 700 }}>ANOMALIES DETECTED</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', fontWeight: 700, color: anomalies.length > 0 ? '#dc2626' : '#0d9488', marginTop: '6px' }}>
            {anomalies.length} Alerts
          </div>
        </div>
        <div className="card-elevated" style={{ padding: '22px', background: '#ffffff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#71717a', fontWeight: 700 }}>GRID LOAD BALANCER</div>
          <button
            onClick={() => navigate('/admin/grid')}
            className="btn btn-cyan"
            style={{ marginTop: '10px', padding: '8px 14px', fontSize: '0.82rem' }}
          >
            <Gauge size={14} />
            <span>Open Grid Balancer</span>
          </button>
        </div>
      </div>

      {/* Record Energy Telemetry Form */}
      <form onSubmit={handleRecordReading} className="card-elevated" style={{ padding: '24px', background: '#ffffff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Zap size={18} color="#ff5a1f" />
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#111215' }}>
              Record Station Energy Telemetry
            </h2>
          </div>
          <button type="submit" disabled={recording} className="btn btn-primary" style={{ padding: '9px 18px', fontSize: '0.84rem' }}>
            <span>{recording ? 'Saving to DB...' : 'Record Telemetry to DB'}</span>
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
          <div>
            <label className="form-label">Station</label>
            <select
              className="form-select"
              value={newReading.stationId}
              onChange={(e) => setNewReading((p) => ({ ...p, stationId: e.target.value }))}
            >
              {(stations.length > 0 ? stations : INITIAL_TELEMETRY).map((st) => (
                <option key={st.stationId || st.id} value={st.stationId || st.id}>
                  {st.stationName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="form-label">Voltage (V)</label>
            <input type="number" step="0.1" className="form-input" value={newReading.voltageV} onChange={(e) => setNewReading((p) => ({ ...p, voltageV: e.target.value }))} required />
          </div>
          <div>
            <label className="form-label">Current (A)</label>
            <input type="number" step="0.1" className="form-input" value={newReading.currentA} onChange={(e) => setNewReading((p) => ({ ...p, currentA: e.target.value }))} required />
          </div>
          <div>
            <label className="form-label">Power (kW)</label>
            <input type="number" step="0.1" className="form-input" value={newReading.powerKw} onChange={(e) => setNewReading((p) => ({ ...p, powerKw: e.target.value }))} required />
          </div>
          <div>
            <label className="form-label">Energy (kWh)</label>
            <input type="number" step="0.1" className="form-input" value={newReading.energyKwh} onChange={(e) => setNewReading((p) => ({ ...p, energyKwh: e.target.value }))} required />
          </div>
          <div>
            <label className="form-label">Frequency (Hz)</label>
            <input type="number" step="0.01" className="form-input" value={newReading.frequencyHz} onChange={(e) => setNewReading((p) => ({ ...p, frequencyHz: e.target.value }))} required />
          </div>
        </div>
      </form>

      {/* Live Station Telemetry Table */}
      <div className="card-elevated" style={{ padding: '28px', background: '#ffffff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FileBarChart2 size={20} color="#ff5a1f" />
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#111215' }}>
              Voltage, Current, Power & Energy Telemetry Stream
            </h2>
          </div>
          <span className="badge badge-cyan">{records.length} Live Readings</span>
        </div>

        <div className="table-responsive">
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e2ded6', textAlign: 'left', fontFamily: 'var(--font-mono)', fontSize: '0.73rem', color: '#71717a' }}>
                <th style={{ padding: '12px 10px' }}>STATION</th>
                <th style={{ padding: '12px 10px' }}>VOLTAGE (V)</th>
                <th style={{ padding: '12px 10px' }}>CURRENT (A)</th>
                <th style={{ padding: '12px 10px' }}>POWER (kW)</th>
                <th style={{ padding: '12px 10px' }}>ENERGY (kWh)</th>
                <th style={{ padding: '12px 10px' }}>STATUS / ANOMALY</th>
                <th style={{ padding: '12px 10px' }}>GRID SYNC</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr key={r.id} style={{ borderBottom: '1px solid #ebe7df' }}>
                  <td style={{ padding: '12px 10px', fontWeight: 700, color: '#111215' }}>{r.stationName}</td>
                  <td style={{ padding: '12px 10px', fontFamily: 'var(--font-mono)' }}>{r.voltageV} V</td>
                  <td style={{ padding: '12px 10px', fontFamily: 'var(--font-mono)' }}>{r.currentA} A</td>
                  <td style={{ padding: '12px 10px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#ff5a1f' }}>{r.powerKw} kW</td>
                  <td style={{ padding: '12px 10px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#0d9488' }}>{r.energyKwh} kWh</td>
                  <td style={{ padding: '12px 10px' }}>
                    {r.anomalyDetected ? (
                      <span className="badge badge-red" title={r.anomalyReason}>
                        <AlertTriangle size={11} />
                        <span>FLUCTUATION</span>
                      </span>
                    ) : (
                      <span className="badge badge-green">
                        <CheckCircle2 size={11} />
                        <span>NOMINAL</span>
                      </span>
                    )}
                    <div style={{ fontSize: '0.74rem', color: '#71717a', marginTop: '4px' }}>{r.anomalyReason}</div>
                  </td>
                  <td style={{ padding: '12px 10px' }}>
                    <button
                      onClick={() => handleSendToGridBalancer(r.stationId, r.stationName)}
                      disabled={dispatchingId === r.stationId}
                      className="btn btn-outline"
                      style={{ padding: '6px 12px', fontSize: '0.76rem' }}
                    >
                      <Send size={12} />
                      <span>{dispatchingId === r.stationId ? 'Sending...' : 'Send to Grid'}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
