import React, { useState, useEffect } from 'react';
import { 
  Server, 
  Cpu, 
  Activity, 
  CheckCircle2, 
  XCircle, 
  RefreshCw, 
  X, 
  ArrowRight, 
  ShieldCheck, 
  Radio, 
  Layers, 
  Zap,
  ExternalLink
} from 'lucide-react';
import { eurekaApi, MICROSERVICES } from '../api/eurekaApi';

export const EurekaModal = ({ isOpen, onClose }) => {
  const [healthData, setHealthData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchEurekaHealth = async () => {
    setLoading(true);
    try {
      const data = await eurekaApi.checkAllServices();
      setHealthData(data);
    } catch (err) {
      console.error('Failed to probe Eureka services', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchEurekaHealth();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 1000,
      background: 'rgba(13, 19, 31, 0.82)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{
        background: '#ffffff',
        borderRadius: '24px',
        width: '100%',
        maxWidth: '920px',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.4)',
        border: '1px solid #e2e8f0',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {/* Header */}
        <div style={{
          padding: '24px 28px',
          borderBottom: '1px solid #f1f5f9',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'linear-gradient(135deg, #0d131f 0%, #1e293b 100%)',
          color: '#ffffff',
          borderRadius: '24px 24px 0 0',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '46px',
              height: '46px',
              borderRadius: '14px',
              background: '#00c853',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 16px rgba(0, 200, 83, 0.4)',
            }}>
              <Server size={24} color="#ffffff" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h2 style={{ fontSize: '1.35rem', fontWeight: 900, color: '#ffffff' }}>
                  Eureka Service Discovery & Topology
                </h2>
                <span style={{
                  padding: '3px 10px',
                  borderRadius: '9999px',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  background: 'rgba(0, 200, 83, 0.2)',
                  color: '#4ade80',
                  border: '1px solid rgba(74, 222, 128, 0.3)',
                }}>
                  PORT 8761
                </span>
              </div>
              <p style={{ fontSize: '0.84rem', color: '#94a3b8', marginTop: '3px' }}>
                Netflix Eureka Dynamic Service Registry & Microservices Mesh Status
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={fetchEurekaHealth}
              disabled={loading}
              className="btn btn-ghost"
              style={{
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '12px',
                padding: '8px 14px',
                fontSize: '0.82rem',
                gap: '6px',
              }}
            >
              <RefreshCw size={15} className={loading ? 'spin' : ''} />
              <span>{loading ? 'Probing...' : 'Re-probe'}</span>
            </button>
            <button
              onClick={onClose}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: 'none',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#ffffff',
              }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Summary Health Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '16px',
          }}>
            <div style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '16px',
              padding: '16px',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                Registered Services
              </div>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0f172a', marginTop: '4px' }}>
                {healthData ? `${healthData.onlineCount} / ${healthData.totalCount}` : '...'}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#00c853', fontWeight: 800, marginTop: '2px' }}>
                {healthData?.allHealthy ? 'All Nodes Healthy' : 'Partial Mesh Online'}
              </div>
            </div>

            <div style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '16px',
              padding: '16px',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                Discovery Registry
              </div>
              <div style={{ 
                fontSize: '1.4rem', 
                fontWeight: 900, 
                color: healthData?.eurekaRegistered ? '#00c853' : '#ef4444', 
                marginTop: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
              }}>
                <Radio size={18} />
                <span>{healthData?.eurekaRegistered ? 'ACTIVE (8761)' : 'STANDALONE'}</span>
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, marginTop: '2px' }}>
                Heartbeat interval: 30s
              </div>
            </div>

            <div style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '16px',
              padding: '16px',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                Gateway Routing
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0284c7', marginTop: '6px' }}>
                lb:// Dynamic
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, marginTop: '2px' }}>
                Port 8080 Single Entry
              </div>
            </div>
          </div>

          {/* Architecture Visual Topology Flow */}
          <div style={{
            background: '#0d131f',
            borderRadius: '20px',
            padding: '22px',
            color: '#ffffff',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <Layers size={18} color="#00c853" />
              <span style={{ fontSize: '0.9rem', fontWeight: 800, letterSpacing: '0.04em', textTransform: 'uppercase', color: '#cbd5e1' }}>
                Runtime Service Mesh Topology
              </span>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              padding: '12px',
              background: 'rgba(255, 255, 255, 0.03)',
              borderRadius: '14px',
            }}>
              <div style={{
                background: 'rgba(0, 200, 83, 0.15)',
                border: '1px solid #00c853',
                padding: '10px 16px',
                borderRadius: '12px',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '0.75rem', color: '#86efac', fontWeight: 800 }}>Client UI</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 900, color: '#ffffff' }}>Port 5173</div>
              </div>

              <ArrowRight size={18} color="#94a3b8" />

              <div style={{
                background: 'rgba(2, 132, 199, 0.15)',
                border: '1px solid #0284c7',
                padding: '10px 16px',
                borderRadius: '12px',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '0.75rem', color: '#7dd3fc', fontWeight: 800 }}>API Gateway</div>
                <div style={{ fontSize: '0.95rem', fontWeight: 900, color: '#ffffff' }}>Port 8080</div>
              </div>

              <ArrowRight size={18} color="#94a3b8" />

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '8px',
              }}>
                <div style={{ background: 'rgba(255, 255, 255, 0.08)', padding: '6px 10px', borderRadius: '8px', fontSize: '0.75rem' }}>
                  <span style={{ color: '#c084fc', fontWeight: 800 }}>User :8081</span>
                </div>
                <div style={{ background: 'rgba(255, 255, 255, 0.08)', padding: '6px 10px', borderRadius: '8px', fontSize: '0.75rem' }}>
                  <span style={{ color: '#4ade80', fontWeight: 800 }}>Station :8082</span>
                </div>
                <div style={{ background: 'rgba(255, 255, 255, 0.08)', padding: '6px 10px', borderRadius: '8px', fontSize: '0.75rem' }}>
                  <span style={{ color: '#facc15', fontWeight: 800 }}>Booking :8083</span>
                </div>
                <div style={{ background: 'rgba(255, 255, 255, 0.08)', padding: '6px 10px', borderRadius: '8px', fontSize: '0.75rem' }}>
                  <span style={{ color: '#38bdf8', fontWeight: 800 }}>Billing :8084</span>
                </div>
              </div>
            </div>
          </div>

          {/* Microservices Table */}
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', marginBottom: '12px' }}>
              Service Instance Registry & Health Probes
            </h3>

            <div className="table-responsive" style={{ border: '1px solid #e2e8f0', borderRadius: '16px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.88rem' }}>
                <thead>
                  <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                    <th style={{ padding: '12px 16px' }}>Service Name</th>
                    <th style={{ padding: '12px 16px' }}>Port</th>
                    <th style={{ padding: '12px 16px' }}>Category</th>
                    <th style={{ padding: '12px 16px' }}>Health Status</th>
                    <th style={{ padding: '12px 16px' }}>Latency</th>
                    <th style={{ padding: '12px 16px' }}>Instances</th>
                  </tr>
                </thead>
                <tbody>
                  {(healthData ? healthData.services : MICROSERVICES).map((srv) => {
                    const isUp = srv.status === 'UP';
                    return (
                      <tr key={srv.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '14px 16px' }}>
                          <div style={{ fontWeight: 800, color: '#0f172a' }}>{srv.name}</div>
                          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{srv.description}</div>
                        </td>
                        <td style={{ padding: '14px 16px', fontFamily: 'monospace', fontWeight: 700, color: '#0284c7' }}>
                          :{srv.port}
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <span style={{
                            padding: '3px 8px',
                            borderRadius: '6px',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            background: '#f1f5f9',
                            color: '#475569',
                          }}>
                            {srv.category}
                          </span>
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            {isUp ? (
                              <>
                                <CheckCircle2 size={16} color="#00c853" />
                                <span style={{ color: '#00a844', fontWeight: 800 }}>ONLINE (UP)</span>
                              </>
                            ) : (
                              <>
                                <XCircle size={16} color="#ef4444" />
                                <span style={{ color: '#ef4444', fontWeight: 800 }}>OFFLINE</span>
                              </>
                            )}
                          </div>
                        </td>
                        <td style={{ padding: '14px 16px', color: '#64748b' }}>
                          {srv.latencyMs !== undefined ? `${srv.latencyMs} ms` : '—'}
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <span style={{
                            padding: '2px 8px',
                            borderRadius: '9999px',
                            fontSize: '0.75rem',
                            fontWeight: 800,
                            background: isUp ? 'rgba(0, 200, 83, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                            color: isUp ? '#00a844' : '#ef4444',
                          }}>
                            {isUp ? '1 Active' : '0 Nodes'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          padding: '16px 28px',
          borderTop: '1px solid #f1f5f9',
          background: '#f8fafc',
          borderRadius: '0 0 24px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
            Live Eureka Registry: <a href="http://localhost:8761" target="_blank" rel="noreferrer" style={{ color: '#00a844', fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>http://localhost:8761 <ExternalLink size={12} /></a>
          </div>
          <button
            onClick={onClose}
            className="btn btn-primary"
            style={{ padding: '8px 24px', fontSize: '0.88rem' }}
          >
            Close Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
