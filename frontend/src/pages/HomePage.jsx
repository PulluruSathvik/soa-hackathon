import React from 'react';
import { HeroCarousel } from '../components/HeroCarousel';
import { NetworkMetricsBar } from '../components/NetworkMetricsBar';
import { RangeSavingsCalculator } from '../components/RangeSavingsCalculator';
import { TripRoutePlanner } from '../components/TripRoutePlanner';
import { HardwareSlider } from '../components/HardwareSlider';
import { LifestyleGallery } from '../components/LifestyleGallery';
import { StationCard } from '../components/StationCard';
import { Zap, MapPin, Compass, Activity, Gauge, PhoneCall, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const processSteps = [
  { icon: MapPin, label: 'Free Site Assessment', desc: 'Site planning and substation capacity feasibility audit.' },
  { icon: Compass, label: 'Execution Plan & Tariff', desc: 'Optimal hardware specification & dynamic pricing setup.' },
  { icon: Zap, label: 'Charger Installation', desc: 'Certified high-voltage wiring & safety compliance.' },
  { icon: Activity, label: 'Mesh Onboarding', desc: 'Connect to Eureka Service Mesh & API Gateway.' },
  { icon: Gauge, label: 'Automated Telemetry', desc: 'Continuous health telemetry & load balancing.' },
  { icon: PhoneCall, label: '24/7 Grid Support', desc: 'Dedicated engineering response for drivers & operators.' },
];

export const HomePage = ({ stations, onReserve }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '56px' }}>
      {/* 1. Asymmetric Split Editorial Hero */}
      <HeroCarousel />

      {/* 2. Live Telemetry Metrics Ribbon */}
      <section>
        <NetworkMetricsBar />
      </section>

      {/* 3. Featured Charging Hubs (Promoted for immediate access) */}
      {stations && stations.length > 0 && (
        <section className="vg-fade-up vg-stagger-2">
          <div className="vg-section-header">
            <div>
              <div className="badge badge-amber" style={{ marginBottom: '10px' }}>
                <MapPin size={12} />
                <span>LIVE HUB ATLAS</span>
              </div>
              <h2 style={{ fontSize: '1.9rem', fontWeight: 700, color: '#111215', marginBottom: '4px' }}>
                Featured Charging Stations
              </h2>
              <div style={{ fontSize: '0.94rem', color: '#52525b' }}>
                Real-time port availability and live substation load capacity
              </div>
            </div>

            <Link to="/stations" className="btn btn-primary" style={{ padding: '10px 20px' }}>
              <span>View All Hubs ({stations.length})</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
            gap: '20px',
          }}>
            {stations.slice(0, 3).map((st) => (
              <StationCard key={st.id} station={st} onReserve={onReserve} />
            ))}
          </div>
        </section>
      )}

      {/* 4. Smart EV Highway Navigator & Route Planner */}
      <section id="trip-planner">
        <TripRoutePlanner stations={stations} onReserveStation={onReserve} />
      </section>

      {/* 5. Interactive Range & Fuel Savings Calculator */}
      <section id="calculator">
        <RangeSavingsCalculator />
      </section>

      {/* 6. Architectural Deployment Blueprint (3x2 Grid) */}
      <section id="process" style={{
        background: '#ebe7df',
        border: '1px solid #d4cfc4',
        borderRadius: '18px',
        padding: '40px 32px',
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '32px',
        }}>
          <div>
            <div className="badge badge-green" style={{ marginBottom: '10px' }}>
              <Zap size={12} />
              <span>DEPLOYMENT BLUEPRINT</span>
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#111215', marginBottom: '6px' }}>
              Charger Setup & <span style={{ color: '#ff5a1f' }}>Grid Integration</span>
            </h2>
            <p style={{ color: '#52525b', fontSize: '0.96rem', maxWidth: '580px' }}>
              Six-stage engineering pipeline to deploy reliable, grid-balanced EV charging infrastructure nationwide.
            </p>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 270px), 1fr))',
          gap: '16px',
        }}>
          {processSteps.map(({ icon: Icon, label, desc }, i) => (
            <div
              key={i}
              className={`card-elevated vg-fade-up vg-stagger-${(i % 4) + 1}`}
              style={{
                padding: '24px',
                background: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '10px',
                  background: '#111215',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Icon size={19} color="#ff5a1f" />
                </div>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: '#ff5a1f',
                  background: '#fff0ea',
                  padding: '3px 8px',
                  borderRadius: '6px',
                }}>
                  STEP 0{i + 1}
                </span>
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.02rem', color: '#111215' }}>
                {label}
              </div>
              <div style={{ fontSize: '0.84rem', color: '#52525b', lineHeight: 1.55 }}>
                {desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Hardware & Software Solutions */}
      <section id="solutions">
        <HardwareSlider />
      </section>

      {/* 8. Lifestyle Gallery */}
      <section id="lifestyle">
        <LifestyleGallery />
      </section>
    </div>
  );
};
