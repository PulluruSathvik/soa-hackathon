import React, { useState, useEffect } from 'react';
import { Server, CheckCircle2, AlertTriangle, RefreshCw, Layers, Radio } from 'lucide-react';
import { checkGatewayHealth } from '../api/apiClient';

export const BackendStatusPill = ({ isLive, setIsLive, onOpenEureka }) => {
  const [checking, setChecking] = useState(false);
  const [lastCheck, setLastCheck] = useState(null);

  const performCheck = async () => {
    setChecking(true);
    const res = await checkGatewayHealth();
    setIsLive(res.online);
    setLastCheck(new Date().toLocaleTimeString());
    setChecking(false);
  };

  useEffect(() => {
    performCheck();
    const interval = setInterval(performCheck, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      onClick={onOpenEureka}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '6px 14px',
        borderRadius: '9999px',
        background: isLive ? 'rgba(0, 200, 83, 0.12)' : 'rgba(239, 68, 68, 0.12)',
        border: isLive ? '1px solid rgba(0, 200, 83, 0.35)' : '1px solid rgba(239, 68, 68, 0.35)',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        fontSize: '0.8rem',
        fontWeight: 800,
        color: isLive ? '#4ade80' : '#f87171',
      }}
      title={isLive ? "API Gateway & Spring Boot connected. Click to open Eureka Topology." : "Backend Server Offline (Port 8080 unreachable). Click to inspect Eureka & services."}
    >
      <div
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: isLive ? '#00c853' : '#ef4444',
          boxShadow: isLive ? '0 0 10px #00c853' : '0 0 10px #ef4444',
          animation: 'pulse-glow 1.5s infinite ease-in-out',
        }}
      />
      <span style={{ letterSpacing: '0.02em' }}>
        {isLive ? 'GATEWAY :8080 LIVE' : 'BACKEND OFFLINE'}
      </span>
      <Radio size={13} style={{ marginLeft: '2px', opacity: 0.8 }} />
    </div>
  );
};
