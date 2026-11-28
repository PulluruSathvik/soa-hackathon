import React, { createContext, useContext, useState, useCallback } from 'react';
import { AlertCircle, CheckCircle2, Info, X, Zap } from 'lucide-react';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback(({ title, message, type = 'info', duration = 4000 }) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type }]);

    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = {
    success: (message, title = 'Success') => addToast({ title, message, type: 'success' }),
    error: (message, title = 'Error') => addToast({ title, message, type: 'error' }),
    info: (message, title = 'Notice') => addToast({ title, message, type: 'info' }),
    volt: (message, title = 'VoltGrid Telemetry') => addToast({ title, message, type: 'volt' }),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}
      {/* Toast Render Container */}
      <div style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        maxWidth: '420px',
        width: 'calc(100vw - 48px)',
        pointerEvents: 'none',
      }}>
        {toasts.map((t) => {
          let borderColor = 'rgba(255, 255, 255, 0.15)';
          let icon = <Info size={20} color="#00d2ff" />;
          let glow = 'rgba(0, 210, 255, 0.2)';

          if (t.type === 'success' || t.type === 'volt') {
            borderColor = 'rgba(0, 245, 155, 0.4)';
            icon = t.type === 'volt' ? <Zap size={20} color="#00f59b" /> : <CheckCircle2 size={20} color="#00f59b" />;
            glow = 'rgba(0, 245, 155, 0.25)';
          } else if (t.type === 'error') {
            borderColor = 'rgba(255, 71, 87, 0.4)';
            icon = <AlertCircle size={20} color="#ff4757" />;
            glow = 'rgba(255, 71, 87, 0.25)';
          }

          return (
            <div
              key={t.id}
              style={{
                pointerEvents: 'auto',
                background: '#0f172a',
                border: `1px solid ${borderColor}`,
                boxShadow: `0 10px 25px -5px rgba(0, 0, 0, 0.7), 0 0 15px ${glow}`,
                borderRadius: '12px',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                animation: 'slideUp 0.25s ease-out',
                color: '#fff',
              }}
            >
              <div style={{ marginTop: '2px', flexShrink: 0 }}>{icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                {t.title && (
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '2px', color: '#f8fafc' }}>
                    {t.title}
                  </div>
                )}
                <div style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.4 }}>
                  {t.message}
                </div>
              </div>
              <button
                onClick={() => removeToast(t.id)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#64748b',
                  cursor: 'pointer',
                  padding: '2px',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <X size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
