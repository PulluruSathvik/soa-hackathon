import React from 'react';
import { InvoicesList } from '../components/InvoicesList';
import { FileText, Zap, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const BillingPage = ({ bills, stations, onPayBill }) => {
  const { isAdmin } = useAuth();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div>
        <div className={`badge ${isAdmin ? 'badge-purple' : 'badge-green'}`} style={{ marginBottom: '8px' }}>
          {isAdmin ? <ShieldCheck size={13} /> : <FileText size={13} />}
          <span>{isAdmin ? 'BILLING SERVICE (:8084) AUDIT LEDGER' : 'MY DYNAMIC INVOICES & PAYMENTS'}</span>
        </div>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 900, color: '#0f172a' }}>
          {isAdmin ? 'Nationwide Dynamic Billing Ledger' : 'My Invoices & Dynamic Energy Tariffs'}
        </h1>
        <p style={{ color: '#64748b', fontSize: '1rem', marginTop: '4px' }}>
          {isAdmin 
            ? 'Audit itemized invoices, energy kWh consumption, peak demand surcharges, and payment settlements across all drivers.'
            : 'Review your charging session invoices, tariff calculations, peak surcharges, and make instant card/UPI payments.'}
        </p>
      </div>

      <InvoicesList
        bills={bills}
        stations={stations}
        onPayBill={onPayBill}
      />
    </div>
  );
};
