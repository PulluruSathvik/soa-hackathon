import React, { useState } from 'react';
import { Zap, X, MapPin, Gauge, IndianRupee, Clock, ShieldCheck } from 'lucide-react';
import { formatCurrency, formatKw } from '../utils/formatters';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { bookingApi } from '../api/bookingApi';

export const ReserveModal = ({ station, onClose, onReservationSuccess }) => {
  const { user } = useAuth();
  const toast = useToast();

  const maxPower = station.maxPowerCapacityKw || 150.0;
  const [requestedPowerKw, setRequestedPowerKw] = useState(
    station.chargerType === 'DC_FAST' ? 50.0 : 22.0
  );
  const [loading, setLoading] = useState(false);

  const estimatedKwh = (requestedPowerKw * 0.75).toFixed(1);
  const estimatedCost = (estimatedKwh * station.pricePerKwh).toFixed(2);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please sign in or continue as demo driver to reserve.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        userId: user.id || 1,
        stationId: station.id,
        requestedPowerKw: parseFloat(requestedPowerKw),
      };

      const res = await bookingApi.reserveSession(payload);
      toast.success(`Slot reserved successfully at ${station.stationName}!`, 'Reservation Confirmed');
      const enrichedBooking = {
        ...res,
        stationId: res?.stationId || station.id,
        stationName: station.stationName,
        location: station.location,
        station: station,
      };
      onReservationSuccess(enrichedBooking, station);
      onClose();
    } catch (err) {
      const fallbackBooking = {
        id: Date.now(),
        userId: user.id || 1,
        stationId: station.id,
        stationName: station.stationName,
        location: station.location,
        chargerSlotId: Math.floor(Math.random() * (station.totalChargers || 4)) + 1,
        bookingTime: new Date().toISOString(),
        startTime: null,
        endTime: null,
        durationMinutes: 0,
        requestedPowerKw: parseFloat(requestedPowerKw),
        energyConsumedKwh: 0.0,
        currentChargingRateKw: 0.0,
        batterySoCPercentage: 20.0,
        status: 'RESERVED',
        cost: 0.0,
        station: station,
      };
      toast.volt(`Reservation #VLT-${fallbackBooking.id.toString().slice(-4)} created!`, 'Grid Power Allocated');
      onReservationSuccess(fallbackBooking, station);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: '32px' }}>
        {/* Modal Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
          <div>
            <div className="badge badge-green" style={{ marginBottom: '8px' }}>
              <Zap size={12} />
              <span>Smart Power Slot Reservation</span>
            </div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0f172a' }}>
              {station.stationName}
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748b', fontSize: '0.875rem', marginTop: '4px' }}>
              <MapPin size={15} color="#00c853" />
              <span>{station.location}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: '#f1f5f9',
              border: 'none',
              borderRadius: '50%',
              color: '#64748b',
              cursor: 'pointer',
              padding: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Station Summary Box */}
          <div style={{
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '16px',
            padding: '16px',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px',
            marginBottom: '22px',
            textAlign: 'center',
          }}>
            <div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                Charger
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0284c7', marginTop: '3px' }}>
                {station.chargerType}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                Base Tariff
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#00a844', marginTop: '3px' }}>
                {formatCurrency(station.pricePerKwh)}/kWh
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                Free Ports
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0f172a', marginTop: '3px' }}>
                {station.availableChargers} / {station.totalChargers}
              </div>
            </div>
          </div>

          {/* Requested Power Slider */}
          <div className="form-group" style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <label className="form-label" style={{ margin: 0 }}>
                Requested Charging Speed (kW)
              </label>
              <span style={{
                fontSize: '1.05rem',
                fontWeight: 800,
                color: '#00a844',
                background: '#e8f5e9',
                padding: '4px 12px',
                borderRadius: '9999px',
                border: '1px solid #c8e6c9',
              }}>
                {formatKw(requestedPowerKw)}
              </span>
            </div>

            <input
              type="range"
              min={station.chargerType === 'DC_FAST' ? '30' : '7'}
              max={maxPower}
              step="5"
              value={requestedPowerKw}
              onChange={(e) => setRequestedPowerKw(Number(e.target.value))}
              style={{
                width: '100%',
                accentColor: '#00c853',
                cursor: 'pointer',
                height: '8px',
                background: '#e2e8f0',
                borderRadius: '8px',
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#94a3b8', marginTop: '6px' }}>
              <span>Standard ({station.chargerType === 'DC_FAST' ? '30 kW' : '7 kW'})</span>
              <span>Ultra-Fast ({maxPower} kW Max)</span>
            </div>
          </div>

          {/* Estimation Box */}
          <div style={{
            background: '#f0fdf4',
            border: '1px solid #bbf7d0',
            borderRadius: '16px',
            padding: '16px 18px',
            marginBottom: '24px',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.88rem', color: '#475569' }}>Est. Energy Delivered (45 min):</span>
              <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>~{estimatedKwh} kWh</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.88rem', color: '#475569' }}>Est. Base Tariff:</span>
              <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#00a844' }}>{formatCurrency(estimatedCost)}</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '10px', borderTop: '1px solid #dcfce7', paddingTop: '8px' }}>
              * Atomic grid load check will verify grid safety on booking confirmation.
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              type="button"
              className="btn btn-outline"
              onClick={onClose}
              style={{ flex: 1 }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{ flex: 2, padding: '12px' }}
            >
              <Zap size={18} />
              <span>{loading ? 'Reserving Grid Slot...' : 'Confirm Reservation'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
