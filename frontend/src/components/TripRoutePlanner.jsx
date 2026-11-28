import React, { useState } from 'react';
import { 
  Navigation, 
  MapPin, 
  Zap, 
  BatteryCharging, 
  ArrowRight, 
  Clock, 
  IndianRupee, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck,
  Compass,
  Car
} from 'lucide-react';
import { formatCurrency, formatKw } from '../utils/formatters';

const highwayCorridors = [
  {
    id: 'blr-chn',
    name: 'Bangalore ➔ Chennai Expressway',
    totalDistanceKm: 340,
    estimatedDriveHours: 5.5,
    stopStation: {
      id: 101,
      stationName: 'VoltGrid Vellore Supercharge Hub',
      location: 'NH 48 Highway Corridor, Vellore',
      distanceFromOriginKm: 180,
      chargerType: 'DC_FAST',
      maxPowerCapacityKw: 150,
      availableChargers: 6,
      totalChargers: 8,
      pricePerKwh: 12.50,
      chargeDurationMins: 22,
    },
  },
  {
    id: 'mum-pun',
    name: 'Mumbai ➔ Pune Expressway',
    totalDistanceKm: 152,
    estimatedDriveHours: 2.8,
    stopStation: {
      id: 102,
      stationName: 'VoltGrid Lonavala Highway Oasis',
      location: 'Mumbai-Pune Expressway Toll Mile 45',
      distanceFromOriginKm: 85,
      chargerType: 'DC_FAST',
      maxPowerCapacityKw: 200,
      availableChargers: 5,
      totalChargers: 8,
      pricePerKwh: 13.00,
      chargeDurationMins: 15,
    },
  },
  {
    id: 'del-jpr',
    name: 'Delhi ➔ Jaipur National Highway (NH 48)',
    totalDistanceKm: 280,
    estimatedDriveHours: 4.6,
    stopStation: {
      id: 103,
      stationName: 'VoltGrid Neemrana Mid-Way Hub',
      location: 'Delhi-Jaipur Highway Corridor, Neemrana',
      distanceFromOriginKm: 135,
      chargerType: 'DC_FAST',
      maxPowerCapacityKw: 150,
      availableChargers: 4,
      totalChargers: 6,
      pricePerKwh: 11.80,
      chargeDurationMins: 20,
    },
  },
  {
    id: 'hyd-vja',
    name: 'Hyderabad ➔ Vijayawada Expressway (NH 65)',
    totalDistanceKm: 275,
    estimatedDriveHours: 4.5,
    stopStation: {
      id: 104,
      stationName: 'VoltGrid Suryapet Solar Grid Hub',
      location: 'Suryapet Highway Junction, NH 65',
      distanceFromOriginKm: 130,
      chargerType: 'DC_FAST',
      maxPowerCapacityKw: 120,
      availableChargers: 3,
      totalChargers: 4,
      pricePerKwh: 12.00,
      chargeDurationMins: 25,
    },
  },
];

const vehicleProfiles = [
  { model: 'Tata Nexon EV Max', batteryKwh: 40.5, realRangeKm: 310, efficiencyKwhPer100Km: 13.2 },
  { model: 'MG ZS EV Long Range', batteryKwh: 50.3, realRangeKm: 360, efficiencyKwhPer100Km: 14.5 },
  { model: 'Hyundai Ioniq 5 / Kia EV6', batteryKwh: 72.6, realRangeKm: 480, efficiencyKwhPer100Km: 15.5 },
  { model: 'Tesla Model 3 Long Range', batteryKwh: 60.0, realRangeKm: 450, efficiencyKwhPer100Km: 13.8 },
];

export const TripRoutePlanner = ({ stations = [], onReserveStation }) => {
  const [selectedCorridorId, setSelectedCorridorId] = useState('blr-chn');
  const [selectedVehicle, setSelectedVehicle] = useState(vehicleProfiles[0]);
  const [startingSoc, setStartingSoc] = useState(90);

  const rawCorridor = highwayCorridors.find((c) => c.id === selectedCorridorId) || highwayCorridors[0];

  // Dynamically attach backend live station ID and status if present
  const matchedStation = stations.find((s) => {
    const sName = (s.stationName || '').toLowerCase();
    const sLoc = (s.location || '').toLowerCase();
    const targetName = (rawCorridor.stopStation.stationName || '').toLowerCase();
    const cityKey = rawCorridor.id === 'blr-chn' ? 'vellore'
      : rawCorridor.id === 'mum-pun' ? 'lonavala'
      : rawCorridor.id === 'del-jpr' ? 'neemrana'
      : 'suryapet';
    return sName.includes(cityKey) || sLoc.includes(cityKey) || sName.includes(targetName);
  });

  const stopStation = matchedStation 
    ? { ...rawCorridor.stopStation, ...matchedStation } 
    : rawCorridor.stopStation;

  const corridor = { ...rawCorridor, stopStation };

  // Energy & SoC calculations
  const kmPerKwh = selectedVehicle.realRangeKm / selectedVehicle.batteryKwh;
  const leg1Distance = corridor.stopStation.distanceFromOriginKm;
  const leg2Distance = corridor.totalDistanceKm - leg1Distance;

  const leg1KwhUsed = leg1Distance / kmPerKwh;
  const leg1SocUsed = (leg1KwhUsed / selectedVehicle.batteryKwh) * 100;
  const arrivalSoc = Math.max(8, Math.round(startingSoc - leg1SocUsed));

  const targetDepartureSoc = 80;
  const kwhToCharge = Math.max(0, ((targetDepartureSoc - arrivalSoc) / 100) * selectedVehicle.batteryKwh);
  const chargingCostInr = Math.round(kwhToCharge * corridor.stopStation.pricePerKwh);

  const leg2KwhUsed = leg2Distance / kmPerKwh;
  const leg2SocUsed = (leg2KwhUsed / selectedVehicle.batteryKwh) * 100;
  const destinationSoc = Math.max(12, Math.round(targetDepartureSoc - leg2SocUsed));

  // Fuel comparison
  const petrolEquivalentCost = Math.round((corridor.totalDistanceKm / 14) * 104);
  const totalTripEvCost = Math.round((corridor.totalDistanceKm / kmPerKwh) * corridor.stopStation.pricePerKwh);
  const tripSavings = Math.max(0, petrolEquivalentCost - totalTripEvCost);

  return (
    <div style={{
      background: 'linear-gradient(135deg, #09101d 0%, #0d1a2d 50%, #081a1a 100%)',
      borderRadius: '28px',
      padding: '44px 36px',
      color: '#ffffff',
      boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.45)',
      border: '1px solid rgba(0, 212, 255, 0.25)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative ambient glow */}
      <div style={{
        position: 'absolute',
        top: '-15%',
        left: '-10%',
        width: '450px',
        height: '450px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0, 212, 255, 0.15) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '36px', position: 'relative', zIndex: 2 }}>
        <div className="badge badge-cyan" style={{
          background: 'rgba(0, 212, 255, 0.16)',
          color: '#00d4ff',
          borderColor: 'rgba(0, 212, 255, 0.35)',
          marginBottom: '12px',
        }}>
          <Navigation size={13} />
          <span>SMART HIGHWAY NAVIGATOR & ROUTE OPTIMIZER</span>
        </div>
        <h2 style={{ fontSize: '2.4rem', fontWeight: 900, color: '#ffffff', marginBottom: '8px' }}>
          Zero Range Anxiety. <span className="text-gradient-cyan">Optimized EV Highway Trips.</span>
        </h2>
        <p style={{ color: '#94a3b8', fontSize: '1.02rem', maxWidth: '680px', margin: '0 auto' }}>
          Calculate highway distance, battery consumption curves, and automatically insert optimal DC Supercharger stops before you hit the road.
        </p>
      </div>

      {/* Selector Controls Bar */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '20px',
        background: 'rgba(255, 255, 255, 0.04)',
        border: '1px solid rgba(255, 255, 255, 0.09)',
        borderRadius: '20px',
        padding: '24px',
        marginBottom: '32px',
        position: 'relative',
        zIndex: 2,
        backdropFilter: 'blur(16px)',
      }}>
        {/* Corridor Select */}
        <div>
          <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#94a3b8', marginBottom: '8px' }}>
            1. Select Highway Corridor
          </label>
          <select
            value={selectedCorridorId}
            onChange={(e) => setSelectedCorridorId(e.target.value)}
            style={{
              width: '100%',
              background: '#0d1526',
              border: '1px solid rgba(0, 212, 255, 0.3)',
              borderRadius: '12px',
              color: '#ffffff',
              padding: '12px 14px',
              fontSize: '0.9rem',
              fontWeight: 700,
              outline: 'none',
              cursor: 'pointer',
            }}
          >
            {highwayCorridors.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.totalDistanceKm} km)
              </option>
            ))}
          </select>
        </div>

        {/* Vehicle Model Select */}
        <div>
          <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#94a3b8', marginBottom: '8px' }}>
            2. Your EV Model
          </label>
          <select
            value={selectedVehicle.model}
            onChange={(e) => {
              const found = vehicleProfiles.find((v) => v.model === e.target.value);
              if (found) setSelectedVehicle(found);
            }}
            style={{
              width: '100%',
              background: '#0d1526',
              border: '1px solid rgba(0, 245, 155, 0.3)',
              borderRadius: '12px',
              color: '#ffffff',
              padding: '12px 14px',
              fontSize: '0.9rem',
              fontWeight: 700,
              outline: 'none',
              cursor: 'pointer',
            }}
          >
            {vehicleProfiles.map((v) => (
              <option key={v.model} value={v.model}>
                {v.model} ({v.batteryKwh} kWh)
              </option>
            ))}
          </select>
        </div>

        {/* Departure Battery SoC */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#94a3b8' }}>
              3. Starting Battery SoC
            </span>
            <span style={{ fontSize: '0.95rem', fontWeight: 900, color: '#00f59b' }}>
              {startingSoc}%
            </span>
          </div>
          <input
            type="range"
            min="40"
            max="100"
            step="5"
            value={startingSoc}
            onChange={(e) => setStartingSoc(Number(e.target.value))}
            className="volt-range-slider"
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#64748b', marginTop: '6px' }}>
            <span>40%</span>
            <span>Recommended: 85-95%</span>
            <span>100%</span>
          </div>
        </div>
      </div>

      {/* Visual Journey Progression Map */}
      <div style={{
        background: 'rgba(11, 18, 32, 0.9)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '24px',
        padding: '32px 28px',
        marginBottom: '28px',
        position: 'relative',
        zIndex: 2,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#ffffff' }}>
              {corridor.name}
            </span>
            <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '2px' }}>
              Total Route: <strong>{corridor.totalDistanceKm} km</strong> • Approx. Drive Time: <strong>~{corridor.estimatedDriveHours} hrs</strong>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <span className="badge badge-green">⚡ DC Fast Ready</span>
            <span className="badge badge-cyan">Optimal Corridor</span>
          </div>
        </div>

        {/* 3-Point Route Waypoint Diagram */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '20px',
          position: 'relative',
        }}>
          {/* Waypoint 1: Origin */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '18px',
            padding: '20px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#00f59b', marginBottom: '8px' }}>
              <MapPin size={18} />
              <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase' }}>Trip Origin (0 km)</span>
            </div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff' }}>Departure Point</div>
            <div style={{ fontSize: '0.85rem', color: '#cbd5e1', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <BatteryCharging size={16} color="#00f59b" />
              <span>Starting Battery: <strong style={{ color: '#00f59b' }}>{startingSoc}% SoC</strong></span>
            </div>
          </div>

          {/* Waypoint 2: Recommended Supercharge Stop */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.12) 0%, rgba(0, 245, 155, 0.08) 100%)',
            border: '1.5px solid rgba(0, 212, 255, 0.45)',
            borderRadius: '18px',
            padding: '20px',
            boxShadow: '0 12px 30px rgba(0, 212, 255, 0.15)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#00d4ff' }}>
                <Zap size={18} />
                <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase' }}>
                  Stop #1 ({corridor.stopStation.distanceFromOriginKm} km)
                </span>
              </div>
              <span className="badge badge-green" style={{ fontSize: '0.65rem' }}>
                {corridor.stopStation.availableChargers} Free
              </span>
            </div>

            <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#ffffff' }}>
              {corridor.stopStation.stationName}
            </div>

            <div style={{ fontSize: '0.78rem', color: '#cbd5e1', marginTop: '4px' }}>
              {corridor.stopStation.location}
            </div>

            <div style={{
              background: 'rgba(0, 0, 0, 0.3)',
              borderRadius: '12px',
              padding: '10px 12px',
              marginTop: '12px',
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.82rem',
            }}>
              <div>
                <span style={{ color: '#f87171' }}>Arrive: <strong>{arrivalSoc}%</strong></span>
                <span style={{ color: '#94a3b8', margin: '0 6px' }}>➔</span>
                <span style={{ color: '#00f59b' }}>Leave: <strong>80%</strong></span>
              </div>
              <div style={{ color: '#00d4ff', fontWeight: 800 }}>
                ~{corridor.stopStation.chargeDurationMins} mins
              </div>
            </div>
          </div>

          {/* Waypoint 3: Destination */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '18px',
            padding: '20px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#c084fc', marginBottom: '8px' }}>
              <CheckCircle2 size={18} />
              <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase' }}>
                Destination ({corridor.totalDistanceKm} km)
              </span>
            </div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff' }}>Safe Arrival</div>
            <div style={{ fontSize: '0.85rem', color: '#cbd5e1', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <BatteryCharging size={16} color="#c084fc" />
              <span>Arrival Battery: <strong style={{ color: '#c084fc' }}>{destinationSoc}% SoC</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Trip Economics & 1-Click Action Footer */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px',
        position: 'relative',
        zIndex: 2,
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        paddingTop: '24px',
      }}>
        <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>
              Estimated Charging Cost
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#00f59b' }}>
              ₹{chargingCostInr}
              <span style={{ fontSize: '0.78rem', color: '#94a3b8', fontWeight: 600, marginLeft: '6px' }}>
                ({Math.round(kwhToCharge)} kWh at stop)
              </span>
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>
              Trip Fuel Savings vs Petrol
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#ffffff' }}>
              ₹{tripSavings} <span style={{ fontSize: '0.78rem', color: '#38bdf8', fontWeight: 700 }}>saved</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            if (onReserveStation) {
              onReserveStation(corridor.stopStation);
            }
          }}
          className="btn btn-primary"
          style={{ padding: '14px 32px', fontSize: '0.98rem', fontWeight: 800 }}
        >
          <Zap size={18} />
          <span>Lock Slot at {corridor.stopStation.stationName}</span>
        </button>
      </div>
    </div>
  );
};
