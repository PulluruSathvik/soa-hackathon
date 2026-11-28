import React, { useState } from 'react';
import { StationCard } from '../components/StationCard';
import { Search, Zap, MapPin } from 'lucide-react';
import { formatKw } from '../utils/formatters';

export const StationsPage = ({ stations, onReserve }) => {
  const [stationSearch, setStationSearch] = useState('');
  const [stationTypeFilter, setStationTypeFilter] = useState('ALL');

  const filteredStations = stations.filter((st) => {
    const matchesSearch =
      st.stationName.toLowerCase().includes(stationSearch.toLowerCase()) ||
      st.location.toLowerCase().includes(stationSearch.toLowerCase());
    const matchesType = stationTypeFilter === 'ALL' || st.chargerType === stationTypeFilter;
    return matchesSearch && matchesType;
  });

  const activeCount = stations.filter((s) => s.status === 'ACTIVE').length;
  const totalChargers = stations.reduce((acc, s) => acc + (s.totalChargers || 0), 0);
  const availableChargers = stations.reduce((acc, s) => acc + (s.availableChargers || 0), 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Header Banner */}
      <div style={{
        background: '#111215',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '18px',
        padding: '32px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          width: '42%',
          backgroundImage: 'url("/images/ev_charger_hub.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.22,
          maskImage: 'linear-gradient(to right, transparent, black 60%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 60%)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <div className="badge badge-amber" style={{ marginBottom: '12px' }}>
                <Zap size={12} />
                <span>LIVE STATION ATLAS</span>
              </div>
              <h1 style={{ fontSize: '2.15rem', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
                Find & Reserve EV Charging Hubs
              </h1>
              <p style={{ color: '#a1a1aa', fontSize: '0.96rem', maxWidth: '540px', lineHeight: 1.6 }}>
                Search across our nationwide smart grid mesh with real-time port telemetry and dynamic off-peak tariffs.
              </p>
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{
                background: 'rgba(255, 90, 31, 0.12)',
                padding: '14px 18px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 90, 31, 0.3)',
                textAlign: 'center',
                minWidth: '96px',
              }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 700, color: '#ff5a1f' }}>{activeCount}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#a1a1aa', fontWeight: 700 }}>ACTIVE HUBS</div>
              </div>
              <div style={{
                background: 'rgba(13, 148, 136, 0.12)',
                padding: '14px 18px',
                borderRadius: '12px',
                border: '1px solid rgba(13, 148, 136, 0.3)',
                textAlign: 'center',
                minWidth: '96px',
              }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 700, color: '#2dd4bf' }}>
                  {availableChargers}/{totalChargers}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#a1a1aa', fontWeight: 700 }}>PORTS FREE</div>
              </div>
              <div style={{
                background: 'rgba(255, 255, 255, 0.06)',
                padding: '14px 18px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                textAlign: 'center',
                minWidth: '104px',
              }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 700, color: '#f4f2ee' }}>
                  {formatKw(stations.reduce((acc, s) => acc + (s.maxPowerCapacityKw || 0), 0))}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#a1a1aa', fontWeight: 700 }}>CAPACITY</div>
              </div>
            </div>
          </div>

          {/* Filter Controls */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            marginTop: '24px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: '20px',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '10px',
              padding: '2px 14px',
              width: '100%',
              maxWidth: '380px',
              gap: '8px',
            }}>
              <Search size={15} color="#a1a1aa" />
              <input
                type="text"
                placeholder="Search by city, address or station name..."
                value={stationSearch}
                onChange={(e) => setStationSearch(e.target.value)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#ffffff',
                  padding: '10px 4px',
                  fontSize: '0.88rem',
                  outline: 'none',
                  width: '100%',
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <div style={{
              display: 'flex',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              padding: '4px',
              borderRadius: '10px',
              gap: '4px',
            }}>
              {[
                { key: 'ALL', label: `All (${stations.length})` },
                { key: 'DC_FAST', label: 'DC Fast' },
                { key: 'AC_LEVEL_2', label: 'AC Level 2' },
              ].map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setStationTypeFilter(key)}
                  style={{
                    border: 'none',
                    background: stationTypeFilter === key ? '#ff5a1f' : 'transparent',
                    color: stationTypeFilter === key ? '#ffffff' : '#a1a1aa',
                    padding: '8px 14px',
                    borderRadius: '7px',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Stations */}
      {filteredStations.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '72px 0', color: '#71717a' }}>
          <div style={{
            width: '68px',
            height: '68px',
            borderRadius: '14px',
            background: '#ebe7df',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 18px',
          }}>
            <MapPin size={30} color="#71717a" />
          </div>
          <h3 style={{ fontSize: '1.25rem', color: '#111215', marginBottom: '6px', fontWeight: 700 }}>No Charging Stations Found</h3>
          <p style={{ color: '#71717a', fontSize: '0.9rem' }}>Try searching for a different city or clearing the active filters.</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
          gap: '20px',
        }}>
          {filteredStations.map((station) => (
            <StationCard
              key={station.id}
              station={station}
              onReserve={onReserve}
            />
          ))}
        </div>
      )}
    </div>
  );
};
