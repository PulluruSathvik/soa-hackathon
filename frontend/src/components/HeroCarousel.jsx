import React, { useState, useEffect } from 'react';
import {
  Zap,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Activity,
  Gauge,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const HeroCarousel = () => {
  const slides = [
    {
      id: 1,
      shortLabel: '01 / SUPERCHARGE',
      tag: 'NATIONWIDE EV SUPERHIGHWAY',
      title: 'Architectural Speed. Zero Range Anxiety.',
      highlight: '150 kW DC Fast Charging Mesh',
      desc: 'Connect to 100,000+ smart charging hubs across 2,200+ cities with real-time slot reservation, live battery telemetry, and dynamic off-peak tariffs.',
      ctaText: 'Explore Station Atlas',
      ctaLink: '/stations',
      badgeIcon: <Zap size={14} color="#ff5a1f" />,
      accentColor: '#ff5a1f',
      image: '/images/ev_supercharger_hero.jpg',
      floatingBadge: '150 kW DC // ACTIVE',
      stats: [
        { label: 'Active Chargers', val: '100,000+' },
        { label: 'Connected Cities', val: '2,200+' },
        { label: 'Peak DC Output', val: '150 kW' },
      ],
    },
    {
      id: 2,
      shortLabel: '02 / COCKPIT HUD',
      tag: 'LIVE TELEMETRY STREAM',
      title: 'Precision Battery State of Charge.',
      highlight: 'Real-Time Wattage & Thermal HUD',
      desc: 'Stream live voltage, current, battery temperature, delivered kWh, and verified carbon offset metrics straight to your VoltGrid Cockpit.',
      ctaText: 'Launch Live Cockpit',
      ctaLink: '/cockpit',
      badgeIcon: <Activity size={14} color="#0d9488" />,
      accentColor: '#0d9488',
      image: '/images/ev_cockpit_hud.jpg',
      floatingBadge: '92% SoC // 18 MIN BOOST',
      stats: [
        { label: 'Energy Streamed', val: '10,100 MWh' },
        { label: 'Avg Charge Time', val: '18 mins' },
        { label: 'CO2 Offset', val: '5M+ kg' },
      ],
    },
    {
      id: 3,
      shortLabel: '03 / GRID BALANCER',
      tag: 'AUTONOMOUS LOAD MESH',
      title: 'Intelligent Substation Balancing.',
      highlight: 'High-Concurrency Power Throttling',
      desc: 'Prevent transformer overloads during peak demand with automated substation load balancing, dynamic tariff incentives, and 50Hz grid monitoring.',
      ctaText: 'Open Grid Balancer',
      ctaLink: '/admin/grid',
      badgeIcon: <Gauge size={14} color="#2563eb" />,
      accentColor: '#2563eb',
      image: '/images/grid_telemetry_hud.jpg',
      floatingBadge: '50.02 Hz // STABLE',
      stats: [
        { label: 'Grid Frequency', val: '50.02 Hz' },
        { label: 'Substations', val: '48 Hubs' },
        { label: 'Auto Balance', val: '99.98%' },
      ],
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[currentSlide];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
      gap: '20px',
      alignItems: 'stretch',
    }}>
      {/* Left Architectural Content Panel */}
      <div style={{
        background: '#111215',
        color: '#f4f2ee',
        borderRadius: '18px',
        padding: '36px 34px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 24px 50px -12px rgba(17, 18, 21, 0.35)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Top Slide Tabs */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', marginBottom: '28px' }}>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {slides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrentSlide(idx)}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  padding: '6px 11px',
                  borderRadius: '6px',
                  border: idx === currentSlide ? `1px solid ${s.accentColor}` : '1px solid rgba(255,255,255,0.1)',
                  background: idx === currentSlide ? 'rgba(255,255,255,0.08)' : 'transparent',
                  color: idx === currentSlide ? '#ffffff' : '#71717a',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {s.shortLabel}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#f4f2ee',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
              aria-label="Previous slide"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#f4f2ee',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
              aria-label="Next slide"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Headline & Copy */}
        <div style={{ marginBottom: '28px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            color: slide.accentColor,
            marginBottom: '12px',
          }}>
            {slide.badgeIcon}
            <span>{slide.tag}</span>
          </div>

          <h1 style={{
            fontSize: 'clamp(1.9rem, 3vw, 2.75rem)',
            fontWeight: 700,
            lineHeight: 1.08,
            color: '#ffffff',
            marginBottom: '10px',
          }}>
            {slide.title}
          </h1>

          <div style={{
            fontSize: '1.05rem',
            fontWeight: 600,
            color: slide.accentColor,
            marginBottom: '14px',
          }}>
            {slide.highlight}
          </div>

          <p style={{
            color: '#a1a1aa',
            fontSize: '0.94rem',
            lineHeight: 1.65,
            maxWidth: '520px',
          }}>
            {slide.desc}
          </p>
        </div>

        {/* Bottom CTA & Stats Strip */}
        <div>
          <div style={{ marginBottom: '24px' }}>
            <Link
              to={slide.ctaLink}
              className="btn btn-primary"
              style={{
                background: slide.accentColor,
                padding: '12px 24px',
                fontSize: '0.92rem',
              }}
            >
              <span>{slide.ctaText}</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px',
            paddingTop: '20px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          }}>
            {slide.stats.map((st, idx) => (
              <div key={idx}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: '#ffffff',
                }}>
                  {st.val}
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  color: '#71717a',
                  textTransform: 'uppercase',
                }}>
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Editorial Photography Frame */}
      <div style={{
        position: 'relative',
        borderRadius: '18px',
        overflow: 'hidden',
        minHeight: '420px',
        border: '1px solid #d4cfc4',
        boxShadow: 'var(--shadow-lg)',
        background: '#1a1c22',
      }}>
        <img
          src={slide.image}
          alt={slide.title}
          className="vg-hero-img"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />

        {/* Subtle Dark Gradient Overlay at Bottom */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(17,18,21,0.05) 40%, rgba(17,18,21,0.78) 100%)',
          pointerEvents: 'none',
        }} />

        {/* Floating Telemetry Pill */}
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '20px',
          right: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap',
        }}>
          <div className="vg-glass-overlay" style={{
            border: `1px solid ${slide.accentColor}`,
            borderRadius: '10px',
            padding: '10px 16px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            fontWeight: 700,
            color: '#ffffff',
          }}>
            <span className="vg-live-dot" style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: slide.accentColor,
            }} />
            <span>{slide.floatingBadge}</span>
          </div>

          <div style={{
            display: 'flex',
            gap: '6px',
          }}>
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                style={{
                  width: idx === currentSlide ? '26px' : '8px',
                  height: '8px',
                  borderRadius: '9999px',
                  border: 'none',
                  background: idx === currentSlide ? slide.accentColor : 'rgba(255,255,255,0.45)',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
