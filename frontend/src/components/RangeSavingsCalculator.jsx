import React, { useState } from 'react';
import { 
  Calculator, 
  IndianRupee, 
  Leaf, 
  Zap, 
  TrendingDown, 
  Car, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Gauge
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const RangeSavingsCalculator = () => {
  const [dailyKm, setDailyKm] = useState(45);
  const [vehicleType, setVehicleType] = useState('SUV');

  const vehicleConfigs = {
    SEDAN: {
      label: 'Compact & Sedan EV',
      efficiencyKwhPer100Km: 13.5,
      petrolKmPerLiter: 16,
      batteryKwh: 40.5,
      fastChargeMin: 24,
    },
    SUV: {
      label: 'Electric SUV / Crossover',
      efficiencyKwhPer100Km: 15.8,
      petrolKmPerLiter: 13,
      batteryKwh: 50.3,
      fastChargeMin: 28,
    },
    PREMIUM: {
      label: 'Performance / Long-Range GT',
      efficiencyKwhPer100Km: 19.5,
      petrolKmPerLiter: 9.5,
      batteryKwh: 85.0,
      fastChargeMin: 18,
    },
  };

  const currentConfig = vehicleConfigs[vehicleType] || vehicleConfigs.SUV;

  const annualKm = dailyKm * 365;
  const petrolPricePerLiter = 104; // Average metro petrol price in INR
  const evTariffPerKwh = 10.5; // Average VoltGrid tariff in INR

  // Calculations
  const petrolAnnualCost = Math.round((annualKm / currentConfig.petrolKmPerLiter) * petrolPricePerLiter);
  const evAnnualCost = Math.round((annualKm * (currentConfig.efficiencyKwhPer100Km / 100)) * evTariffPerKwh);
  const annualSavings = Math.max(0, petrolAnnualCost - evAnnualCost);
  const savingsPercent = Math.round((annualSavings / petrolAnnualCost) * 100);

  // Carbon metrics
  const co2SavedKg = Math.round(annualKm * 0.142); // 142g CO2/km saved
  const treesEquivalent = Math.max(1, Math.round(co2SavedKg / 21)); // 1 tree absorbs ~21kg/year

  const formatInr = (val) => new Intl.NumberFormat('en-IN').format(val);

  return (
    <div style={{
      background: 'linear-gradient(155deg, #16181d 0%, #111215 100%)',
      borderRadius: '18px',
      padding: '44px 36px',
      color: '#f4f2ee',
      boxShadow: '0 25px 60px -15px rgba(17, 18, 21, 0.42)',
      border: '1px solid rgba(255, 90, 31, 0.25)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative ambient glow */}
      <div style={{
        position: 'absolute',
        top: '-15%',
        right: '-10%',
        width: '450px',
        height: '450px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255, 90, 31, 0.14) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '36px', position: 'relative', zIndex: 2 }}>
        <div className="badge badge-amber" style={{
          background: 'rgba(255, 90, 31, 0.15)',
          color: '#ff5a1f',
          borderColor: 'rgba(255, 90, 31, 0.35)',
          marginBottom: '12px',
        }}>
          <Calculator size={13} />
          <span>INTERACTIVE TARIFF & FUEL SAVINGS CALCULATOR</span>
        </div>
        <h2 style={{ fontSize: '2.2rem', fontWeight: 700, color: '#ffffff', marginBottom: '10px' }}>
          See How Much You Save with <span className="text-gradient-green">VoltGrid</span>
        </h2>
        <p style={{ color: '#a1a1aa', fontSize: '0.98rem', maxWidth: '640px', margin: '0 auto' }}>
          Compare real-world petrol expenses against dynamic EV grid tariffs. Save up to 80% on every kilometre traveled.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '36px',
        position: 'relative',
        zIndex: 2,
        alignItems: 'center',
      }}>
        {/* Left Inputs Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.04)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '22px',
          padding: '28px',
          backdropFilter: 'blur(16px)',
        }}>
          {/* Vehicle Type Picker */}
          <div style={{ marginBottom: '26px' }}>
            <label style={{
              display: 'block',
              fontSize: '0.8rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: '#cbd5e1',
              marginBottom: '12px',
            }}>
              1. Select Vehicle Segment
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
              {[
                { key: 'SEDAN', label: 'Sedan EV', icon: '🚗' },
                { key: 'SUV', label: 'SUV / Crossover', icon: '🚙' },
                { key: 'PREMIUM', label: 'GT / Supercar', icon: '⚡' },
              ].map(({ key, label, icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setVehicleType(key)}
                  style={{
                    background: vehicleType === key ? 'rgba(0, 245, 155, 0.18)' : 'rgba(255, 255, 255, 0.04)',
                    border: vehicleType === key ? '1.5px solid #00f59b' : '1px solid rgba(255, 255, 255, 0.08)',
                    color: vehicleType === key ? '#00f59b' : '#94a3b8',
                    padding: '12px 8px',
                    borderRadius: '14px',
                    fontWeight: 800,
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: '1.3rem', marginBottom: '4px' }}>{icon}</div>
                  <div>{label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Daily Distance Slider */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#cbd5e1' }}>
                2. Daily Commute Distance
              </span>
              <span style={{ fontSize: '1.4rem', fontWeight: 900, color: '#00f59b' }}>
                {dailyKm} km <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600 }}>({formatInr(annualKm)} km/yr)</span>
              </span>
            </div>

            <input
              type="range"
              min="10"
              max="200"
              step="5"
              value={dailyKm}
              onChange={(e) => setDailyKm(Number(e.target.value))}
              className="volt-range-slider"
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b', marginTop: '8px', fontWeight: 700 }}>
              <span>10 km (City)</span>
              <span>100 km (Highway)</span>
              <span>200 km (Fleet)</span>
            </div>
          </div>

          {/* Quick Spec Tags */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px',
            background: 'rgba(255, 255, 255, 0.03)',
            padding: '16px',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.06)',
          }}>
            <div>
              <div style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 700 }}>BATTERY CAPACITY</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ffffff', marginTop: '2px' }}>
                {currentConfig.batteryKwh} kWh
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 700 }}>DC 10-80% CHARGE</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#00d4ff', marginTop: '2px' }}>
                ~{currentConfig.fastChargeMin} mins
              </div>
            </div>
          </div>
        </div>

        {/* Right Output Results Card */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(0, 245, 155, 0.08) 0%, rgba(0, 212, 255, 0.06) 100%)',
          border: '1.5px solid rgba(0, 245, 155, 0.35)',
          borderRadius: '24px',
          padding: '36px 30px',
          boxShadow: '0 20px 45px rgba(0, 245, 155, 0.12)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <Sparkles size={16} color="#00f59b" />
            <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#00f59b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Projected Annual Fuel Savings
            </span>
          </div>

          <div style={{ fontSize: '3.2rem', fontWeight: 900, color: '#ffffff', lineHeight: 1.05, marginBottom: '6px' }}>
            ₹{formatInr(annualSavings)}
            <span style={{ fontSize: '1.1rem', color: '#00f59b', fontWeight: 700, marginLeft: '6px' }}>/ year</span>
          </div>

          <p style={{ fontSize: '0.86rem', color: '#cbd5e1', marginBottom: '24px' }}>
            You save approximately <strong style={{ color: '#00f59b' }}>{savingsPercent}%</strong> on propulsion costs compared to an equivalent internal combustion petrol car.
          </p>

          {/* Visual Cost Comparison Bar */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px', fontWeight: 700 }}>
              <span style={{ color: '#f87171' }}>Petrol Cost: ₹{formatInr(petrolAnnualCost)}</span>
              <span style={{ color: '#00f59b' }}>VoltGrid EV: ₹{formatInr(evAnnualCost)}</span>
            </div>
            <div style={{ height: '14px', background: 'rgba(239, 68, 68, 0.35)', borderRadius: '9999px', overflow: 'hidden', display: 'flex' }}>
              <div style={{
                height: '100%',
                width: `${100 - savingsPercent}%`,
                background: 'linear-gradient(90deg, #00f59b, #00c853)',
                borderRadius: '9999px',
                transition: 'width 0.4s ease',
              }} />
            </div>
          </div>

          {/* Eco Impact Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '14px',
            marginBottom: '26px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '20px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(0, 245, 155, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Leaf size={18} color="#00f59b" />
              </div>
              <div>
                <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#ffffff' }}>{formatInr(co2SavedKg)} kg</div>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>CO2 Prevented</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(2, 132, 199, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Gauge size={18} color="#38bdf8" />
              </div>
              <div>
                <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#ffffff' }}>~{treesEquivalent} Trees</div>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600 }}>Clean Air Equivalent</div>
              </div>
            </div>
          </div>

          <Link
            to="/stations"
            className="btn btn-primary"
            style={{ width: '100%', padding: '13px', fontSize: '0.98rem', fontWeight: 800 }}
          >
            <Zap size={18} />
            <span>Find Fast Chargers & Start Saving</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
