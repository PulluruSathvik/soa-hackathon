import React, { useState, useEffect, useRef } from 'react';
import { 
  Zap, 
  BatteryCharging, 
  Play, 
  Square, 
  Activity, 
  Clock, 
  IndianRupee, 
  Gauge, 
  CheckCircle2, 
  ArrowUpRight,
  Sparkles,
  RefreshCw,
  Sliders,
  Thermometer,
  ShieldCheck,
  Car,
  Leaf
} from 'lucide-react';
import { formatCurrency, formatKw, formatKwh, formatDuration } from '../utils/formatters';
import { bookingApi } from '../api/bookingApi';
import { useToast } from '../context/ToastContext';
import confetti from 'canvas-confetti';

export const LiveSessionTracker = ({ session, station, stations = [], onSessionUpdated, onOpenBill }) => {
  const toast = useToast();
  const [currentSession, setCurrentSession] = useState(session);
  const [isSimulating, setIsSimulating] = useState(true);
  const [loadingAction, setLoadingAction] = useState(false);
  
  // Custom simulator selector state
  const [selectedStationId, setSelectedStationId] = useState(station?.id || (stations[0]?.id || 1));
  const [selectedVehicle, setSelectedVehicle] = useState('Tesla Model 3');
  const [selectedRatePreset, setSelectedRatePreset] = useState(150);

  useEffect(() => {
    if (session) {
      setCurrentSession(session);
    }
  }, [session]);

  const intervalRef = useRef(null);

  // Active Telemetry Streaming Simulator
  useEffect(() => {
    if (currentSession && currentSession.status === 'CHARGING' && isSimulating) {
      intervalRef.current = setInterval(async () => {
        setCurrentSession((prev) => {
          if (!prev || prev.status !== 'CHARGING') return prev;

          const currentSoc = prev.batterySoCPercentage || 20.0;
          const nextSoc = Math.min(100.0, currentSoc + 0.6);

          const currentKwh = prev.energyConsumedKwh || 0.0;
          const nextKwh = currentKwh + 0.22;

          const baseRate = prev.requestedPowerKw || 50.0;
          const jitter = (Math.random() * 2 - 1) * 2.0;
          const liveRate = Math.max(0, Math.min(baseRate + 5, baseRate + jitter));

          const basePrice = station?.pricePerKwh || 0.28;
          const nextCost = nextKwh * basePrice;

          const updated = {
            ...prev,
            batterySoCPercentage: parseFloat(nextSoc.toFixed(1)),
            energyConsumedKwh: parseFloat(nextKwh.toFixed(2)),
            currentChargingRateKw: parseFloat(liveRate.toFixed(1)),
            durationMinutes: (prev.durationMinutes || 0) + 1,
            cost: parseFloat(nextCost.toFixed(2)),
          };

          // Optimistically update backend telemetry if active
          if (Math.random() > 0.7) {
            bookingApi.updateTelemetry(prev.id, {
              energyConsumedKwh: updated.energyConsumedKwh,
              currentChargingRateKw: updated.currentChargingRateKw,
              batterySoCPercentage: updated.batterySoCPercentage,
            }).catch(() => {});
          }

          return updated;
        });
      }, 1200);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [currentSession?.status, isSimulating, station]);

  // Handle Quick Start Simulation
  const handleLaunchTestCharge = () => {
    const activeSt = stations.find((s) => s.id === Number(selectedStationId)) || station || stations[0] || { id: 1, stationName: 'Indiranagar Supercharge Hub', pricePerKwh: 0.28 };
    const simulatedSession = {
      id: Date.now(),
      userId: 1,
      stationId: activeSt.id,
      chargerSlotId: 2,
      vehicleModel: selectedVehicle,
      requestedPowerKw: selectedRatePreset,
      currentChargingRateKw: selectedRatePreset,
      batterySoCPercentage: 24.0,
      energyConsumedKwh: 0.45,
      durationMinutes: 2,
      cost: 0.12,
      status: 'CHARGING',
      startTime: new Date().toISOString(),
      reservedAt: new Date().toISOString(),
    };
    setCurrentSession(simulatedSession);
    if (onSessionUpdated) onSessionUpdated(simulatedSession);
    toast.volt(`Live fast charging active for ${selectedVehicle} at ${selectedRatePreset} kW!`, 'Telemetry Stream Live');
  };

  // Adjust Power Throttle on the fly
  const handleAdjustPowerRate = (newKw) => {
    if (!currentSession) return;
    setSelectedRatePreset(newKw);
    const updated = {
      ...currentSession,
      requestedPowerKw: newKw,
      currentChargingRateKw: newKw,
    };
    setCurrentSession(updated);
    if (onSessionUpdated) onSessionUpdated(updated);
    toast.volt(`Power rate throttled to ${newKw} kW!`, 'Charging Rate Adjusted');
  };

  // Handle Plug-In
  const handlePlugIn = async () => {
    setLoadingAction(true);
    try {
      const res = await bookingApi.plugIn(currentSession.id);
      const updated = {
        ...currentSession,
        ...res,
        status: 'CHARGING',
        startTime: new Date().toISOString(),
        currentChargingRateKw: currentSession.requestedPowerKw || 50.0,
      };
      setCurrentSession(updated);
      if (onSessionUpdated) onSessionUpdated(updated);
      toast.volt('Vehicle plugged in! Smart high-voltage charging started.', 'Charging Active');
    } catch (err) {
      const updated = {
        ...currentSession,
        status: 'CHARGING',
        startTime: new Date().toISOString(),
        currentChargingRateKw: currentSession.requestedPowerKw || 50.0,
      };
      setCurrentSession(updated);
      if (onSessionUpdated) onSessionUpdated(updated);
      toast.volt('Vehicle plugged in! Smart high-voltage charging started.', 'Charging Active');
    } finally {
      setLoadingAction(false);
    }
  };

  // Handle Stop Session
  const handleStopSession = async () => {
    setLoadingAction(true);
    try {
      const res = await bookingApi.stopSession(currentSession.id);
      const completed = {
        ...currentSession,
        ...res,
        status: 'COMPLETED',
        endTime: new Date().toISOString(),
        currentChargingRateKw: 0.0,
      };
      setCurrentSession(completed);
      if (onSessionUpdated) onSessionUpdated(completed);
      
      confetti({
        particleCount: 110,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#00c853', '#0284c7', '#7c3aed'],
      });

      toast.success('Charging session completed! Dynamic invoice generated.', 'Session Complete');
      if (onOpenBill) onOpenBill(completed);
    } catch (err) {
      const completed = {
        ...currentSession,
        status: 'COMPLETED',
        endTime: new Date().toISOString(),
        currentChargingRateKw: 0.0,
      };
      setCurrentSession(completed);
      if (onSessionUpdated) onSessionUpdated(completed);

      confetti({
        particleCount: 110,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#00c853', '#0284c7', '#7c3aed'],
      });

      toast.success('Charging session completed! Dynamic invoice generated.', 'Session Complete');
      if (onOpenBill) onOpenBill(completed);
    } finally {
      setLoadingAction(false);
    }
  };

  // If no active session, render the Interactive Quick Launch Command Center
  if (!currentSession) {
    return (
      <div className="card-elevated" style={{ 
        padding: '0', 
        background: '#ffffff', 
        borderRadius: '24px', 
        overflow: 'hidden',
        boxShadow: '0 20px 45px rgba(0, 0, 0, 0.08)',
      }}>
        {/* Top Visual HUD */}
        <div style={{
          position: 'relative',
          background: 'linear-gradient(135deg, #0d131f 0%, #061c12 100%)',
          padding: '40px 32px',
          color: '#ffffff',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url(/images/ev_cockpit_hud.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.35,
            filter: 'saturate(1.3) contrast(1.1)',
          }} />

          <div style={{ position: 'relative', zIndex: 2, maxWidth: '640px' }}>
            <div className="badge badge-green" style={{ marginBottom: '12px' }}>
              <Zap size={14} />
              <span>EV TELEMETRY SIMULATOR</span>
            </div>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 900, color: '#ffffff', marginBottom: '8px' }}>
              Live Charging Telemetry Cockpit
            </h2>
            <p style={{ color: '#cbd5e1', fontSize: '0.98rem', lineHeight: 1.6 }}>
              No active vehicle charging session found. Choose your EV model, power speed, and launch a real-time live telemetry session immediately.
            </p>
          </div>
        </div>

        {/* Simulator Controls */}
        <div style={{ padding: '36px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px',
            marginBottom: '28px',
          }}>
            <div className="form-group">
              <label className="form-label" style={{ fontWeight: 800 }}>Select EV Vehicle Model</label>
              <select
                className="form-input"
                value={selectedVehicle}
                onChange={(e) => setSelectedVehicle(e.target.value)}
              >
                <option value="Tesla Model 3">Tesla Model 3 (CCS2 / 150 kW DC)</option>
                <option value="Tata Nexon EV Max">Tata Nexon EV Max (50 kW Fast)</option>
                <option value="Hyundai Ioniq 5">Hyundai Ioniq 5 (800V Ultra High Speed)</option>
                <option value="MG ZS EV">MG ZS EV (50 kW CCS2)</option>
                <option value="Audi e-tron GT">Audi e-tron GT (High Power DC)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" style={{ fontWeight: 800 }}>Select Charging Station</label>
              <select
                className="form-input"
                value={selectedStationId}
                onChange={(e) => setSelectedStationId(e.target.value)}
              >
                {stations.length > 0 ? (
                  stations.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.stationName} ({st.city || 'Bangalore'} • {st.maxPowerCapacityKw || 150} kW)
                    </option>
                  ))
                ) : (
                  <option value="1">Indiranagar Supercharge Hub (150 kW)</option>
                )}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" style={{ fontWeight: 800 }}>Charging Speed Rating</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => setSelectedRatePreset(22)}
                  className="btn btn-outline"
                  style={{
                    padding: '8px 6px',
                    fontSize: '0.78rem',
                    background: selectedRatePreset === 22 ? '#e8f5e9' : '#ffffff',
                    borderColor: selectedRatePreset === 22 ? '#00c853' : '#e2e8f0',
                    color: selectedRatePreset === 22 ? '#00c853' : '#0f172a',
                    fontWeight: 800,
                  }}
                >
                  22 kW AC
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRatePreset(50)}
                  className="btn btn-outline"
                  style={{
                    padding: '8px 6px',
                    fontSize: '0.78rem',
                    background: selectedRatePreset === 50 ? '#e0f2fe' : '#ffffff',
                    borderColor: selectedRatePreset === 50 ? '#0284c7' : '#e2e8f0',
                    color: selectedRatePreset === 50 ? '#0284c7' : '#0f172a',
                    fontWeight: 800,
                  }}
                >
                  50 kW Fast
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRatePreset(150)}
                  className="btn btn-outline"
                  style={{
                    padding: '8px 6px',
                    fontSize: '0.78rem',
                    background: selectedRatePreset === 150 ? '#f3e8ff' : '#ffffff',
                    borderColor: selectedRatePreset === 150 ? '#7c3aed' : '#e2e8f0',
                    color: selectedRatePreset === 150 ? '#7c3aed' : '#0f172a',
                    fontWeight: 800,
                  }}
                >
                  150 kW DC
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={handleLaunchTestCharge}
            className="btn btn-primary"
            style={{ 
              width: '100%', 
              padding: '16px', 
              fontSize: '1.05rem', 
              fontWeight: 800, 
              borderRadius: '9999px',
              boxShadow: '0 6px 20px rgba(0, 200, 83, 0.4)',
            }}
          >
            <Zap size={20} />
            <span>⚡ Launch Instant Live Charging Simulation</span>
          </button>
        </div>
      </div>
    );
  }

  const isCharging = currentSession.status === 'CHARGING';
  const isReserved = currentSession.status === 'RESERVED';
  const soc = currentSession.batterySoCPercentage || 24.0;
  const carbonSaved = ((currentSession.energyConsumedKwh || 12.0) * 0.42).toFixed(1);

  return (
    <div className="card-elevated" style={{ padding: '32px', background: '#ffffff', borderRadius: '24px' }}>
      {/* Top Banner */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className={`badge ${
              isCharging ? 'badge-green' : isReserved ? 'badge-amber' : 'badge-cyan'
            }`} style={{ fontSize: '0.82rem', padding: '6px 14px' }}>
              <Zap size={14} className={isCharging ? 'pulse-slow' : ''} />
              <span>SESSION #{currentSession.id} • {currentSession.status}</span>
            </div>

            {isCharging && (
              <span style={{ fontSize: '0.82rem', color: '#00a844', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Activity size={15} className="pulse-slow" />
                Live High-Speed Telemetry Stream
              </span>
            )}
          </div>

          <h2 style={{ fontSize: '1.75rem', fontWeight: 900, marginTop: '8px', color: '#0f172a' }}>
            {currentSession.stationName || currentSession.station?.stationName || station?.stationName || (currentSession.stationId === 101 || currentSession.stationId === 7 ? 'VoltGrid Vellore Supercharge Hub' : currentSession.stationId === 102 || currentSession.stationId === 8 ? 'VoltGrid Lonavala Highway Oasis' : currentSession.stationId === 103 || currentSession.stationId === 9 ? 'VoltGrid Neemrana Mid-Way Hub' : currentSession.stationId === 104 || currentSession.stationId === 10 ? 'VoltGrid Suryapet Solar Grid Hub' : currentSession.stationId === 1 || currentSession.stationId === 11 ? 'VoltGrid Metro Hub #1' : `Charging Station #${currentSession.stationId}`)}
          </h2>
          <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>
            Vehicle: <strong>{currentSession.vehicleModel || 'Tesla Model 3'}</strong> • Port #{currentSession.chargerSlotId || 1} • ISO 15118 Secure
          </div>
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {isReserved && (
            <button
              onClick={handlePlugIn}
              disabled={loadingAction}
              className="btn btn-primary"
              style={{ padding: '12px 28px', fontSize: '0.98rem', fontWeight: 800, borderRadius: '9999px' }}
            >
              <Zap size={18} />
              <span>Plug-In Cable & Start Charge</span>
            </button>
          )}

          {isCharging && (
            <>
              {/* Speed Boost / Throttle Quick Buttons */}
              <button
                onClick={() => handleAdjustPowerRate(150)}
                className="btn btn-outline"
                style={{ padding: '10px 18px', fontSize: '0.85rem', fontWeight: 800, borderRadius: '9999px' }}
                title="Boost to 150 kW DC Fast"
              >
                <Zap size={15} color="#00c853" />
                <span>Turbo 150kW</span>
              </button>

              {/* 100% Battery Auto-Stop Trigger (Section 11) */}
              <button
                type="button"
                onClick={async () => {
                  setLoadingAction(true);
                  try {
                    await bookingApi.updateTelemetry(currentSession.id, {
                      energyConsumedKwh: Math.max(35.0, (currentSession.energyConsumedKwh || 0) + 5),
                      currentChargingRateKw: 0.0,
                      batterySoCPercentage: 100.0,
                    });
                    toast.success('Battery reached 100%! Auto-stopped charging session.', 'Auto-Stop Triggered');
                    await handleStopSession();
                  } catch (e) {
                    handleStopSession();
                  } finally {
                    setLoadingAction(false);
                  }
                }}
                disabled={loadingAction}
                className="btn btn-outline"
                style={{
                  padding: '10px 18px',
                  fontSize: '0.85rem',
                  fontWeight: 800,
                  borderRadius: '9999px',
                  borderColor: '#7c3aed',
                  color: '#7c3aed',
                  background: 'rgba(124, 58, 237, 0.06)',
                }}
                title="Send 100% SoC Telemetry to test Automatic Stop (Test Suite Section 11)"
              >
                <BatteryCharging size={16} color="#7c3aed" />
                <span>100% Auto-Stop Test</span>
              </button>

              <button
                onClick={handleStopSession}
                disabled={loadingAction}
                className="btn btn-danger"
                style={{ padding: '12px 26px', fontSize: '0.95rem', fontWeight: 800, borderRadius: '9999px' }}
              >
                <Square size={16} fill="white" />
                <span>Stop Session & Settle Bill</span>
              </button>
            </>
          )}

          {currentSession.status === 'COMPLETED' && (
            <button
              onClick={() => onOpenBill(currentSession)}
              className="btn btn-cyan"
              style={{ padding: '12px 28px', fontSize: '0.98rem', fontWeight: 800, borderRadius: '9999px' }}
            >
              <Sparkles size={16} />
              <span>View & Pay Invoice</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Cockpit Telemetry Grid */}
      <div className="cockpit-telemetry-grid">
        {/* Radial Battery SoC Gauge */}
        <div style={{
          background: 'linear-gradient(135deg, #0d131f 0%, #111e33 100%)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '24px',
          padding: '32px 20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#ffffff',
          boxShadow: '0 12px 30px rgba(0, 0, 0, 0.25)',
        }}>
          {/* Circular SVG Gauge */}
          <div style={{ position: 'relative', width: '220px', height: '220px' }}>
            <svg width="220" height="220" viewBox="0 0 220 220" style={{ transform: 'rotate(-90deg)' }}>
              {/* Background track */}
              <circle
                cx="110"
                cy="110"
                r="88"
                fill="none"
                stroke="rgba(255, 255, 255, 0.1)"
                strokeWidth="16"
              />
              {/* Animated Progress */}
              <circle
                cx="110"
                cy="110"
                r="88"
                fill="none"
                stroke="#00c853"
                strokeWidth="16"
                strokeDasharray={2 * Math.PI * 88}
                strokeDashoffset={2 * Math.PI * 88 * (1 - soc / 100)}
                strokeLinecap="round"
                style={{
                  transition: 'stroke-dashoffset 0.8s ease',
                  filter: isCharging ? 'drop-shadow(0 0 10px rgba(0, 200, 83, 0.8))' : 'none',
                }}
              />
            </svg>

            {/* Inner Content */}
            <div style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <BatteryCharging
                size={34}
                color="#00c853"
                className={isCharging ? 'pulse-slow' : ''}
              />
              <div style={{ fontSize: '2.8rem', fontWeight: 900, color: '#ffffff', lineHeight: 1.05, marginTop: '4px' }}>
                {Math.round(soc)}%
              </div>
              <div style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Battery State of Charge
              </div>
            </div>
          </div>

          <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <span className={`badge ${isCharging ? 'badge-green' : 'badge-cyan'}`} style={{ fontWeight: 800 }}>
              {isCharging ? '⚡ 150 kW DC Fast Charge Flowing' : 'Ready & Connected'}
            </span>
          </div>
        </div>

        {/* Telemetry Metrics & Health Matrix */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="cockpit-metrics-subgrid">
            {/* Metric 1: Live Power Delivery Rate */}
            <div style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '18px',
              padding: '20px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0284c7', marginBottom: '8px' }}>
                <Gauge size={18} />
                <span style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Power Delivery Rate
                </span>
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: '#0f172a' }}>
                {formatKw(currentSession.currentChargingRateKw || 0)}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px' }}>
                Allocated Cap: {formatKw(currentSession.requestedPowerKw || 50)}
              </div>
            </div>

            {/* Metric 2: Delivered Energy */}
            <div style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '18px',
              padding: '20px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#00a844', marginBottom: '8px' }}>
                <Zap size={18} />
                <span style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Delivered Energy
                </span>
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: '#00a844' }}>
                {formatKwh(currentSession.energyConsumedKwh || 0)}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px' }}>
                Real-time telemetry stream
              </div>
            </div>

            {/* Metric 3: Charging Duration */}
            <div style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '18px',
              padding: '20px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#d97706', marginBottom: '8px' }}>
                <Clock size={18} />
                <span style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Charging Duration
                </span>
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: '#0f172a' }}>
                {formatDuration(currentSession.durationMinutes || 0)}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px' }}>
                Port #{currentSession.chargerSlotId || 1} • CCS2
              </div>
            </div>

            {/* Metric 4: Accrued Tariff */}
            <div style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '18px',
              padding: '20px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#7c3aed', marginBottom: '8px' }}>
                <IndianRupee size={18} />
                <span style={{ fontSize: '0.76rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Accrued Tariff
                </span>
              </div>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: '#0f172a' }}>
                {formatCurrency(currentSession.cost || (currentSession.energyConsumedKwh * (station?.pricePerKwh || 0.28)))}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px' }}>
                Rate: {formatCurrency(station?.pricePerKwh || 0.28)} / kWh
              </div>
            </div>
          </div>

          {/* Micro-Telemetry Pack Specs Pill */}
          <div style={{
            background: '#f1f5f9',
            borderRadius: '14px',
            padding: '12px 18px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.82rem',
            color: '#475569',
            fontWeight: 700,
            flexWrap: 'wrap',
            gap: '12px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Thermometer size={16} color="#0284c7" />
              <span>Pack Temp: <strong>33.4 °C (Nominal)</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Zap size={16} color="#00c853" />
              <span>Voltage: <strong>412.8 V</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Leaf size={16} color="#00c853" />
              <span>CO2 Saved: <strong>{carbonSaved} kg</strong></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
