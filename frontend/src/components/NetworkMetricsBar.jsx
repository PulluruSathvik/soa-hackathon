import React from 'react';
import { Zap, ShieldCheck, Activity, Globe, Leaf, Clock, TrendingUp } from 'lucide-react';

export const NetworkMetricsBar = () => {
  const metrics = [
    {
      icon: <Zap size={20} color="#ff5a1f" />,
      accentColor: '#ff5a1f',
      val: '100,000+',
      label: 'Fast Charging Ports',
      sub: 'In 2,200+ Indian Towns & Cities',
      badge: 'LIVE HUBS',
    },
    {
      icon: <Activity size={20} color="#0d9488" />,
      accentColor: '#0d9488',
      val: '2.4M+ kWh',
      label: 'Delivered Clean Energy',
      sub: 'Dynamic off-peak grid tariffs',
      badge: 'FLOWING',
    },
    {
      icon: <ShieldCheck size={20} color="#2563eb" />,
      accentColor: '#2563eb',
      val: '99.98%',
      label: 'Substation Mesh Uptime',
      sub: 'Automated load-shedding safety',
      badge: 'VERIFIED',
    },
    {
      icon: <Leaf size={20} color="#d97706" />,
      accentColor: '#d97706',
      val: '5,400+ Tonnes',
      label: 'Carbon Dioxide Offset',
      sub: 'Equivalent to 2.5L trees planted',
      badge: 'GREEN PLEDGE',
    },
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '20px',
    }}>
      {metrics.map((m, idx) => (
        <div
          key={idx}
          className={`card-elevated vg-fade-up vg-stagger-${idx + 1}`}
          style={{
            background: '#ffffff',
            border: '1px solid #e2ded6',
            borderRadius: '16px',
            padding: '22px 20px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle top color line */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '3px',
            background: `linear-gradient(90deg, ${m.accentColor}, transparent)`,
          }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: `${m.accentColor}18`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              {m.icon}
            </div>

            <span style={{
              fontSize: '0.68rem',
              fontWeight: 800,
              padding: '3px 8px',
              borderRadius: '9999px',
              background: `${m.accentColor}15`,
              color: m.accentColor,
              letterSpacing: '0.04em',
            }}>
              {m.badge}
            </span>
          </div>

          <div style={{
            fontSize: '1.85rem',
            fontWeight: 900,
            color: '#0f172a',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            marginBottom: '4px',
          }}>
            {m.val}
          </div>

          <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#334155', marginBottom: '2px' }}>
            {m.label}
          </div>

          <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
            {m.sub}
          </div>
        </div>
      ))}
    </div>
  );
};
