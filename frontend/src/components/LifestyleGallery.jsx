import React from 'react';
import { Home, ShoppingBag, Truck, Briefcase, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const LifestyleGallery = () => {
  const cards = [
    {
      id: 'rest',
      title: 'While you rest',
      desc: 'Smart overnight residential charging. Wake up every morning with a 100% battery at off-peak discount tariffs.',
      icon: <Home size={20} color="#2563eb" />,
      bgIcon: '#dbeafe',
      speed: '7.4 kW - 22 kW AC',
      perk: 'Lowest Off-Peak Tariff',
    },
    {
      id: 'shop',
      title: 'While you shop',
      desc: 'Charge while enjoying retail and dining at shopping malls and city centers with 30-minute rapid top-ups.',
      icon: <ShoppingBag size={20} color="#ff5a1f" />,
      bgIcon: '#fff0ea',
      speed: '50 kW DC Fast',
      perk: '+150 km in 25 mins',
    },
    {
      id: 'road',
      title: 'While on the road',
      desc: 'Highway supercharger corridors engineered for long-distance road trips with ultra-fast power delivery.',
      icon: <Truck size={20} color="#0d9488" />,
      bgIcon: '#ccfbf1',
      speed: '150 kW - 250 kW Supercharge',
      perk: 'Zero Highway Anxiety',
    },
    {
      id: 'work',
      title: 'While you work',
      desc: 'Workplace and corporate campus charging with automated grid load balancing and reconciled billing.',
      icon: <Briefcase size={20} color="#9333ea" />,
      bgIcon: '#f3e8ff',
      speed: '22 kW AC Dual-Port',
      perk: 'Enterprise Billing',
    },
  ];

  return (
    <div>
      {/* Split Architectural Showcase Banner */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
        gap: '20px',
        marginBottom: '24px',
        alignItems: 'stretch',
      }}>
        <div style={{
          background: '#111215',
          color: '#f4f2ee',
          borderRadius: '18px',
          padding: '36px 32px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          border: '1px solid rgba(255, 255, 255, 0.08)',
        }}>
          <div>
            <div className="badge badge-amber" style={{ marginBottom: '14px' }}>
              <Zap size={12} />
              <span>DAILY FULL MOBILITY</span>
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#ffffff', marginBottom: '12px', lineHeight: 1.12 }}>
              Charging in the Background. <span style={{ color: '#ff5a1f' }}>Life in the Foreground.</span>
            </h2>
            <p style={{ color: '#a1a1aa', fontSize: '0.94rem', lineHeight: 1.65, marginBottom: '24px' }}>
              From timber-and-glass urban courtyards to highway supercharging corridors, VoltGrid integrates effortlessly into every part of your day.
            </p>
          </div>

          <div>
            <Link to="/stations" className="btn btn-primary" style={{ padding: '12px 24px' }}>
              <span>Find Nearby Hubs</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div style={{
          borderRadius: '18px',
          overflow: 'hidden',
          minHeight: '280px',
          border: '1px solid #d4cfc4',
          position: 'relative',
        }}>
          <img
            src="/images/ev_charger_hub.jpg"
            alt="Urban architectural EV charging hub"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <div style={{
            position: 'absolute',
            bottom: '16px',
            left: '16px',
            background: 'rgba(17, 18, 21, 0.85)',
            backdropFilter: 'blur(10px)',
            color: '#ffffff',
            padding: '8px 14px',
            borderRadius: '8px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.74rem',
            fontWeight: 700,
            border: '1px solid rgba(255, 90, 31, 0.45)',
          }}>
            ARCHITECTURAL URBAN HUB // 24/7 ACCESS
          </div>
        </div>
      </div>

      {/* 4 Lifestyle Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '16px',
      }}>
        {cards.map((card) => (
          <div key={card.id} className="card-elevated" style={{ padding: '24px', background: '#ffffff' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '10px',
              background: card.bgIcon,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '14px',
            }}>
              {card.icon}
            </div>

            <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#111215', marginBottom: '8px' }}>
              {card.title}
            </h4>

            <p style={{ fontSize: '0.85rem', color: '#52525b', lineHeight: 1.55, marginBottom: '18px', minHeight: '60px' }}>
              {card.desc}
            </p>

            <div style={{
              borderTop: '1px solid #e2ded6',
              paddingTop: '12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              fontSize: '0.78rem',
              fontFamily: 'var(--font-mono)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#71717a' }}>
                <span>OUTPUT</span>
                <span style={{ fontWeight: 700, color: '#111215' }}>{card.speed}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#0f766e', fontWeight: 700 }}>
                <span>PERK</span>
                <span>{card.perk}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
