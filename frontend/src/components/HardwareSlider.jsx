import React, { useState } from 'react';
import { Zap, Activity, Gauge, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HardwareSlider = () => {
  const items = [
    {
      id: 1,
      code: '01',
      title: 'Smart EV Hardware',
      subtitle: 'Ultra-Fast DC Superchargers & Level 2 AC Hubs',
      desc: 'Robust charging hardware engineered for commercial depots, public transit corridors, and high-turnover fleet hubs with up to 250 kW peak output.',
      badge: 'HARDWARE',
      icon: Zap,
      color: '#ff5a1f',
      route: '/stations',
      stat: '150 kW – 250 kW Peak DC',
      specs: ['CCS2 & Type-2 Dual Gun', 'IP65 Weatherproof Chassis', 'Liquid-Cooled Cables'],
    },
    {
      id: 2,
      code: '02',
      title: 'Telemetry Cockpit OS',
      subtitle: 'Live Energy Telemetry & Battery SoC Monitoring',
      desc: 'Instant vehicle plug-in detection, real-time battery % streaming, power delivery rate tracking, and automated stop-charge triggers.',
      badge: 'TELEMETRY',
      icon: Activity,
      color: '#0d9488',
      route: '/cockpit',
      stat: 'Sub-Second Live Stream',
      specs: ['Real-Time SoC Curve', 'Thermal & Voltage Guard', 'Instant Session Control'],
    },
    {
      id: 3,
      code: '03',
      title: 'Autonomous Grid Balancer',
      subtitle: 'Atomic Power Allocation & Substation Telemetry',
      desc: 'Protects local substations and distribution transformers with atomic slot reservations, real-time kW load shedding, and grid stabilization.',
      badge: 'GRID CMS',
      icon: Gauge,
      color: '#2563eb',
      route: '/admin/grid',
      stat: 'Atomic Power Verification',
      specs: ['50.02 Hz Mesh Sync', 'Peak Shaving Throttling', 'Zero Overload Guarantee'],
    },
    {
      id: 4,
      code: '04',
      title: 'Dynamic Tariff Engine',
      subtitle: 'Automated Invoicing & Instant Surcharge Calculation',
      desc: 'Smart pricing engine adjusts for peak grid demand, delivering transparent itemized receipts with instant Card, UPI, and Wallet settlement.',
      badge: 'BILLING',
      icon: TrendingUp,
      color: '#d97706',
      route: '/billing',
      stat: 'Reconciled Invoicing',
      specs: ['Off-Peak Incentives', 'Tax-Ready Digital PDF', 'Multi-Rail Settlement'],
    },
  ];

  const [activeItem, setActiveItem] = useState(0);
  const current = items[activeItem];
  const ActiveIcon = current.icon;

  return (
    <div>
      <div className="vg-section-header">
        <div>
          <div className="badge badge-amber" style={{ marginBottom: '10px' }}>
            <Zap size={12} />
            <span>MODULAR STACK</span>
          </div>
          <h2 style={{ fontSize: '1.95rem', fontWeight: 700, color: '#111215', marginBottom: '4px' }}>
            Smart Charging Infrastructure Suite
          </h2>
          <p style={{ fontSize: '0.94rem', color: '#52525b', maxWidth: '620px' }}>
            Select a platform layer to inspect its hardware, telemetry, grid balancing, and tariff capabilities.
          </p>
        </div>
      </div>

      {/* Interactive 2-Column Spec Switcher */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
        gap: '20px',
        alignItems: 'stretch',
      }}>
        {/* Left Selector List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {items.map((item, idx) => {
            const isSelected = activeItem === idx;
            const ItemIcon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveItem(idx)}
                style={{
                  textAlign: 'left',
                  padding: '18px 20px',
                  borderRadius: '14px',
                  background: isSelected ? '#111215' : '#ffffff',
                  color: isSelected ? '#ffffff' : '#111215',
                  border: isSelected ? `1px solid ${item.color}` : '1px solid #e2ded6',
                  boxShadow: isSelected ? `0 14px 28px -8px ${item.color}33` : 'var(--shadow-sm)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '14px',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: isSelected ? `${item.color}22` : '#f4f2ee',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <ItemIcon size={18} color={item.color} />
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: isSelected ? item.color : '#71717a', fontWeight: 700 }}>
                      {item.code} // {item.badge}
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.02rem', fontWeight: 700 }}>
                      {item.title}
                    </div>
                  </div>
                </div>
                <ArrowRight size={16} color={isSelected ? item.color : '#a1a1aa'} />
              </button>
            );
          })}
        </div>

        {/* Right Obsidian Detail Stage */}
        <div
          key={current.id}
          className="vg-scale-in"
          style={{
            background: 'linear-gradient(155deg, #16181d 0%, #111215 100%)',
            border: `1px solid ${current.color}55`,
            borderRadius: '18px',
            padding: '34px 32px',
            color: '#f4f2ee',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 24px 48px -12px rgba(17, 18, 21, 0.38)',
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '22px' }}>
              <div style={{
                width: '52px',
                height: '52px',
                borderRadius: '12px',
                background: `${current.color}20`,
                border: `1px solid ${current.color}55`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <ActiveIcon size={24} color={current.color} />
              </div>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                fontWeight: 700,
                padding: '5px 12px',
                borderRadius: '6px',
                background: 'rgba(255,255,255,0.06)',
                color: current.color,
                border: `1px solid ${current.color}44`,
              }}>
                {current.stat}
              </span>
            </div>

            <h3 style={{ fontSize: '1.65rem', fontWeight: 700, color: '#ffffff', marginBottom: '8px' }}>
              {current.title}
            </h3>
            <div style={{ fontSize: '0.92rem', fontWeight: 600, color: current.color, marginBottom: '14px' }}>
              {current.subtitle}
            </div>
            <p style={{ fontSize: '0.92rem', color: '#a1a1aa', lineHeight: 1.65, marginBottom: '24px' }}>
              {current.desc}
            </p>

            {/* Spec Chips */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
              {current.specs.map((sp, i) => (
                <span
                  key={i}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    padding: '6px 11px',
                    borderRadius: '6px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#e4e4e7',
                  }}
                >
                  {sp}
                </span>
              ))}
            </div>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '18px',
            borderTop: '1px solid rgba(255,255,255,0.08)',
          }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: '#71717a' }}>
              MODULE {current.code} / 04
            </span>
            <Link
              to={current.route}
              className="btn btn-primary"
              style={{ background: current.color, padding: '10px 20px' }}
            >
              <span>Open Module</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
