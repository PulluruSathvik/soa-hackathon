import React from 'react';
import {
  MapPin,
  Zap,
  Gauge,
} from 'lucide-react';
import { formatCurrency, formatKw } from '../utils/formatters';

export const StationCard = ({ station, onReserve }) => {
  const isAvailable = station.status === 'ACTIVE' && station.availableChargers > 0;
  const loadPercentage = Math.min(
    100,
    Math.round(((station.currentLoadKw || 0) / (station.maxPowerCapacityKw || 150)) * 100)
  );

  let loadColor = '#0d9488';
  let loadLabel = 'Optimal Load';
  if (loadPercentage > 85) {
    loadColor = '#dc2626';
    loadLabel = 'Peak Demand';
  } else if (loadPercentage > 60) {
    loadColor = '#d97706';
    loadLabel = 'Moderate Demand';
  }

  const isDcFast = station.chargerType === 'DC_FAST';

  return (
    <div
      className="card-elevated"
      style={{
        padding: '22px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        background: '#ffffff',
        overflow: 'hidden',
      }}
    >
      {/* Top Architectural Accent Strip */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: isDcFast
          ? 'linear-gradient(90deg, #ff5a1f, #f59e0b)'
          : 'linear-gradient(90deg, #0d9488, #2563eb)',
      }} />

      <div>
        {/* Header Badges */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', marginTop: '4px', gap: '8px', flexWrap: 'wrap' }}>
          <div className={`badge ${isDcFast ? 'badge-amber' : 'badge-cyan'}`}>
            <Zap size={11} />
            <span>{isDcFast ? 'DC Fast' : 'AC Level 2'}</span>
          </div>

          <div className={`badge ${
            station.status === 'ACTIVE'
              ? (station.availableChargers > 0 ? 'badge-green' : 'badge-amber')
              : 'badge-red'
          }`}>
            {station.status === 'ACTIVE' ? (
              station.availableChargers > 0 ? 'READY' : 'OCCUPIED'
            ) : 'MAINTENANCE'}
          </div>
        </div>

        {/* Station Name & Location */}
        <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '6px', color: '#111215' }}>
          {station.stationName}
        </h3>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          color: '#52525b',
          fontSize: '0.86rem',
          marginBottom: '18px',
        }}>
          <MapPin size={14} color="#ff5a1f" style={{ flexShrink: 0 }} />
          <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
            {station.location}
          </span>
        </div>

        {/* Charger Ports */}
        <div style={{
          background: '#f9f8f6',
          border: '1px solid #e2ded6',
          borderRadius: '12px',
          padding: '13px',
          marginBottom: '16px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#71717a', fontWeight: 700 }}>
              PORTS
            </span>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              fontWeight: 700,
              color: station.availableChargers > 0 ? '#0f766e' : '#d97706',
            }}>
              {station.availableChargers}/{station.totalChargers} FREE
            </span>
          </div>

          <div style={{ display: 'flex', gap: '5px' }}>
            {Array.from({ length: station.totalChargers || 4 }).map((_, idx) => {
              const isSlotFree = idx < (station.availableChargers || 0);
              return (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    height: '6px',
                    borderRadius: '3px',
                    background: isSlotFree ? '#0d9488' : '#d4cfc4',
                    transition: 'all 0.3s',
                  }}
                  title={isSlotFree ? `Port #${idx + 1} Available` : `Port #${idx + 1} Occupied`}
                />
              );
            })}
          </div>
        </div>

        {/* Grid Load Telemetry */}
        <div style={{ marginBottom: '18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Gauge size={14} color={loadColor} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#71717a', fontWeight: 700 }}>
                SUBSTATION LOAD
              </span>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 700, color: loadColor }}>
              {formatKw(station.currentLoadKw)} / {formatKw(station.maxPowerCapacityKw)}
            </span>
          </div>

          <div style={{
            height: '7px',
            background: '#ebe7df',
            borderRadius: '9999px',
            overflow: 'hidden',
          }}>
            <div
              style={{
                height: '100%',
                width: `${loadPercentage}%`,
                background: loadColor,
                borderRadius: '9999px',
                transition: 'width 0.5s ease',
              }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#71717a' }}>
            <span>{loadLabel}</span>
            <span>{loadPercentage}%</span>
          </div>
        </div>
      </div>

      {/* Footer: Price & Action */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: '14px',
        borderTop: '1px solid #e2ded6',
      }}>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#71717a', fontWeight: 700, textTransform: 'uppercase' }}>
            Tariff
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, color: '#111215' }}>
            {formatCurrency(station.pricePerKwh)}
            <span style={{ fontSize: '0.76rem', color: '#71717a', fontWeight: 500 }}> / kWh</span>
          </div>
        </div>

        <button
          onClick={() => onReserve(station)}
          disabled={!isAvailable}
          className={`btn ${isAvailable ? 'btn-primary' : 'btn-outline'}`}
          style={{
            opacity: isAvailable ? 1 : 0.5,
            cursor: isAvailable ? 'pointer' : 'not-allowed',
            padding: '9px 18px',
            fontSize: '0.86rem',
          }}
        >
          <Zap size={15} />
          <span>{isAvailable ? 'Reserve Slot' : 'In Use'}</span>
        </button>
      </div>
    </div>
  );
};
