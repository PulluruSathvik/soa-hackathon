import React, { useState } from 'react';
import { 
  FileText, 
  IndianRupee, 
  CreditCard, 
  CheckCircle2, 
  Clock, 
  Search, 
  Download,
  Zap,
  ShieldCheck,
  User
} from 'lucide-react';
import { formatCurrency, formatKwh, formatDateTime } from '../utils/formatters';
import { useAuth } from '../context/AuthContext';

export const InvoicesList = ({ bills = [], stations = [], onPayBill }) => {
  const { user, isAdmin } = useAuth();
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  const getStationName = (b) => {
    if (b && typeof b === 'object') {
      if (b.stationName) return b.stationName;
      if (b.station?.stationName) return b.station.stationName;
      const stId = b.stationId;
      const found = stations.find((s) => s.id === stId);
      if (found) return found.stationName;
      if (stId === 101 || stId === 7) return 'VoltGrid Vellore Supercharge Hub';
      if (stId === 102 || stId === 8) return 'VoltGrid Lonavala Highway Oasis';
      if (stId === 103 || stId === 9) return 'VoltGrid Neemrana Mid-Way Hub';
      if (stId === 104 || stId === 10) return 'VoltGrid Suryapet Solar Grid Hub';
      if (stId === 1 || stId === 11) return 'VoltGrid Metro Hub #1';
      if (stId === 2) return 'VoltGrid Express Station #2';
      return stId ? `Station #${stId}` : 'Charging Station';
    }
    const found = stations.find((s) => s.id === b);
    if (found) return found.stationName;
    if (b === 101 || b === 7) return 'VoltGrid Vellore Supercharge Hub';
    if (b === 102 || b === 8) return 'VoltGrid Lonavala Highway Oasis';
    if (b === 103 || b === 9) return 'VoltGrid Neemrana Mid-Way Hub';
    if (b === 104 || b === 10) return 'VoltGrid Suryapet Solar Grid Hub';
    if (b === 1 || b === 11) return 'VoltGrid Metro Hub #1';
    if (b === 2) return 'VoltGrid Express Station #2';
    return b ? `Station #${b}` : 'Charging Station';
  };

  const filteredBills = bills.filter((b) => {
    const matchesFilter = filter === 'ALL' || b.paymentStatus === filter;
    const matchesSearch = 
      b.id.toString().includes(search) || 
      (b.sessionId && b.sessionId.toString().includes(search)) ||
      (b.userId && b.userId.toString().includes(search));
    return matchesFilter && matchesSearch;
  });

  const totalRevenue = bills
    .filter((b) => b.paymentStatus === 'PAID')
    .reduce((acc, b) => acc + (b.totalAmount || 0), 0);

  const pendingAmount = bills
    .filter((b) => b.paymentStatus === 'PENDING')
    .reduce((acc, b) => acc + (b.totalAmount || 0), 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Financial Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '18px' }}>
        <div className="card-elevated" style={{ padding: '24px', background: '#ffffff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#00a844', marginBottom: '6px' }}>
            <CheckCircle2 size={20} />
            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase' }}>
              {isAdmin ? 'Total Cleared Invoices' : 'My Settled Payments'}
            </span>
          </div>
          <div style={{ fontSize: '2.1rem', fontWeight: 900, color: '#00a844' }}>
            {formatCurrency(totalRevenue)}
          </div>
          <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px' }}>
            Dynamic energy tariffs reconciled on Billing Service (:8084)
          </div>
        </div>

        <div className="card-elevated" style={{ padding: '24px', background: '#ffffff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#d97706', marginBottom: '6px' }}>
            <Clock size={20} />
            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase' }}>
              Pending Balance Due
            </span>
          </div>
          <div style={{ fontSize: '2.1rem', fontWeight: 900, color: '#d97706' }}>
            {formatCurrency(pendingAmount)}
          </div>
          <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px' }}>
            Awaiting payment settlement
          </div>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="card-elevated" style={{ padding: '28px', background: '#ffffff' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '24px',
        }}>
          <div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 900, color: '#0f172a' }}>
              {isAdmin ? 'Master Dynamic Billing Ledger (All Users)' : 'My Dynamic Energy Invoices & Tariffs'}
            </h2>
            <div style={{ fontSize: '0.88rem', color: '#64748b', marginTop: '3px' }}>
              Itemized billing logs including base kWh tariffs, peak demand surcharges, and instant verification seals
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
              borderRadius: '9999px',
              padding: '2px 14px',
              width: '200px',
            }}>
              <Search size={16} color="#64748b" />
              <input
                type="text"
                placeholder="Search invoice or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#0f172a',
                  padding: '8px',
                  fontSize: '0.88rem',
                  outline: 'none',
                  width: '100%',
                }}
              />
            </div>

            <div style={{
              display: 'flex',
              background: '#f1f5f9',
              padding: '3px',
              borderRadius: '9999px',
            }}>
              {['ALL', 'PENDING', 'PAID'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  style={{
                    border: 'none',
                    background: filter === tab ? '#00c853' : 'transparent',
                    color: filter === tab ? '#ffffff' : '#64748b',
                    padding: '7px 14px',
                    borderRadius: '9999px',
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredBills.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 0', color: '#94a3b8' }}>
            <FileText size={36} style={{ margin: '0 auto 12px', opacity: 0.4 }} />
            <div>No invoices found matching criteria.</div>
          </div>
        ) : (
          <div className="table-responsive">
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  <th style={{ padding: '14px' }}>Invoice ID</th>
                  <th style={{ padding: '14px' }}>Session / Station</th>
                  {isAdmin && <th style={{ padding: '14px' }}>Driver</th>}
                  <th style={{ padding: '14px' }}>Energy Consumed</th>
                  <th style={{ padding: '14px' }}>Base Cost</th>
                  <th style={{ padding: '14px' }}>Peak Surcharge</th>
                  <th style={{ padding: '14px' }}>Total Amount</th>
                  <th style={{ padding: '14px' }}>Payment Status</th>
                  <th style={{ padding: '14px', textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredBills.map((b) => {
                  const isPaid = b.paymentStatus === 'PAID';

                  return (
                    <tr
                      key={b.id}
                      style={{
                        borderBottom: '1px solid #f1f5f9',
                        transition: 'background 0.2s',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = '#f8fafc')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <td style={{ padding: '16px 14px' }}>
                        <div style={{ fontWeight: 800, color: '#0f172a' }}>
                          #INV-{b.id}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                          {formatDateTime(b.issuedAt)}
                        </div>
                      </td>

                      <td style={{ padding: '16px 14px' }}>
                        <div style={{ fontWeight: 700, color: '#0f172a' }}>
                          {getStationName(b)}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: '#0284c7' }}>
                          Session #{b.sessionId || b.id}
                        </div>
                      </td>

                      {isAdmin && (
                        <td style={{ padding: '16px 14px', fontSize: '0.85rem', color: '#64748b' }}>
                          Driver #{b.userId || 1}
                        </td>
                      )}

                      <td style={{ padding: '16px 14px', fontWeight: 800, color: '#00a844' }}>
                        {formatKwh(b.energyConsumedKwh || 0)}
                      </td>

                      <td style={{ padding: '16px 14px', color: '#64748b', fontWeight: 600 }}>
                        {formatCurrency(b.energyCost || 0)}
                      </td>

                      <td style={{ padding: '16px 14px', color: '#d97706', fontWeight: 700 }}>
                        +{formatCurrency(b.peakSurcharge || 0)}
                      </td>

                      <td style={{ padding: '16px 14px', fontWeight: 900, color: '#0f172a', fontSize: '1.05rem' }}>
                        {formatCurrency(b.totalAmount || 0)}
                      </td>

                      <td style={{ padding: '16px 14px' }}>
                        <span className={`badge ${isPaid ? 'badge-green' : 'badge-amber'}`}>
                          {isPaid ? <CheckCircle2 size={13} /> : <Clock size={13} />}
                          <span>{b.paymentStatus}</span>
                        </span>
                      </td>

                      <td style={{ padding: '16px 14px', textAlign: 'right' }}>
                        <button
                          onClick={() => onPayBill(b)}
                          className={`btn ${isPaid ? 'btn-outline' : isAdmin ? 'btn-outline' : 'btn-primary'}`}
                          style={{ 
                            padding: '7px 18px', 
                            fontSize: '0.82rem',
                            ...(isAdmin && !isPaid ? { 
                              borderColor: '#7c3aed', 
                              color: '#7c3aed',
                              background: 'rgba(124, 58, 237, 0.06)',
                              fontWeight: 700 
                            } : {})
                          }}
                        >
                          {isPaid 
                            ? 'View Receipt' 
                            : isAdmin 
                            ? 'Audit Invoice' 
                            : 'Pay Invoice'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
