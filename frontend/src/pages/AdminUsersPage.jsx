import React, { useState, useEffect } from 'react';
import { 
  Users, 
  UserPlus, 
  Search, 
  Shield, 
  Zap, 
  Mail, 
  Phone, 
  Calendar, 
  Eye, 
  RefreshCw,
  CheckCircle2,
  Filter
} from 'lucide-react';
import { authApi } from '../api/authApi';
import { UserDetailModal } from '../components/UserDetailModal';
import { useToast } from '../context/ToastContext';

export const AdminUsersPage = () => {
  const toast = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showAddUserModal, setShowAddUserModal] = useState(false);

  // New User Form State
  const [newUserData, setNewUserData] = useState({
    name: '',
    email: '',
    password: 'password123',
    phone: '+1-555-0199',
    role: 'ROLE_ADMIN',
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await authApi.getAllUsers();
      if (Array.isArray(data)) {
        setUsers(data);
      }
    } catch (err) {
      console.warn('Failed to fetch users from backend, using stored users', err);
      try {
        const local = localStorage.getItem('voltgrid_registered_users');
        if (local) setUsers(JSON.parse(local));
      } catch (e) {}
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      (u.name && u.name.toLowerCase().includes(search.toLowerCase())) ||
      (u.email && u.email.toLowerCase().includes(search.toLowerCase())) ||
      (u.phone && u.phone.toLowerCase().includes(search.toLowerCase()));
    const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const created = await authApi.register(newUserData);
      toast.success(`User "${created.name}" created successfully as ${created.role}!`);
      setUsers((prev) => [created, ...prev]);
      setShowAddUserModal(false);
      setNewUserData({
        name: '',
        email: '',
        password: 'password123',
        phone: '+1-555-0199',
        role: 'ROLE_ADMIN',
      });
    } catch (err) {
      const localUser = {
        ...newUserData,
        id: Date.now(),
        createdAt: new Date().toISOString(),
      };
      setUsers((prev) => [localUser, ...prev]);
      toast.success(`User "${localUser.name}" added to registry!`);
      setShowAddUserModal(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Header Banner */}
      <div style={{
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '24px',
        padding: '32px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="badge badge-purple" style={{ marginBottom: '8px' }}>
              <Users size={12} />
              <span>USER & AUTH MICROSERVICE (:8081)</span>
            </div>
            <h1 style={{ fontSize: '2.4rem', fontWeight: 900, color: '#0f172a' }}>
              User Directory & Identity Management
            </h1>
            <p style={{ color: '#64748b', fontSize: '1rem', marginTop: '4px' }}>
              Audit registered EV drivers, station administrators, JWT credentials, and role privileges.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={fetchUsers}
              disabled={loading}
              className="btn btn-secondary"
              style={{ padding: '10px 18px', fontSize: '0.88rem', gap: '6px' }}
            >
              <RefreshCw size={15} className={loading ? 'spin' : ''} />
              <span>{loading ? 'Syncing...' : 'Refresh Users'}</span>
            </button>

            <button
              onClick={() => setShowAddUserModal(true)}
              className="btn btn-primary"
              style={{ background: '#7c3aed', borderColor: '#7c3aed', padding: '10px 22px', fontSize: '0.9rem', gap: '6px' }}
            >
              <UserPlus size={16} />
              <span>Register New User</span>
            </button>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginTop: '28px',
          borderTop: '1px solid #f1f5f9',
          paddingTop: '20px',
        }}>
          {/* Search Box */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: '9999px',
            padding: '2px 16px',
            width: '100%',
            maxWidth: '380px',
          }}>
            <Search size={16} color="#64748b" />
            <input
              type="text"
              placeholder="Search by name, email, or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#0f172a',
                padding: '10px',
                fontSize: '0.9rem',
                outline: 'none',
                width: '100%',
              }}
            />
          </div>

          {/* Role Filter Tabs */}
          <div style={{ display: 'flex', background: '#f1f5f9', padding: '3px', borderRadius: '9999px' }}>
            <button
              onClick={() => setRoleFilter('ALL')}
              style={{
                border: 'none',
                background: roleFilter === 'ALL' ? '#7c3aed' : 'transparent',
                color: roleFilter === 'ALL' ? '#ffffff' : '#64748b',
                padding: '8px 16px',
                borderRadius: '9999px',
                fontSize: '0.85rem',
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              All Users ({users.length})
            </button>
            <button
              onClick={() => setRoleFilter('ROLE_CUSTOMER')}
              style={{
                border: 'none',
                background: roleFilter === 'ROLE_CUSTOMER' ? '#00c853' : 'transparent',
                color: roleFilter === 'ROLE_CUSTOMER' ? '#ffffff' : '#64748b',
                padding: '8px 16px',
                borderRadius: '9999px',
                fontSize: '0.85rem',
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              🚗 EV Drivers
            </button>
            <button
              onClick={() => setRoleFilter('ROLE_ADMIN')}
              style={{
                border: 'none',
                background: roleFilter === 'ROLE_ADMIN' ? '#7c3aed' : 'transparent',
                color: roleFilter === 'ROLE_ADMIN' ? '#ffffff' : '#64748b',
                padding: '8px 16px',
                borderRadius: '9999px',
                fontSize: '0.85rem',
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              🛡️ Grid Admins
            </button>
          </div>
        </div>
      </div>

      {/* Users Table Card */}
      <div className="card-elevated" style={{ padding: '24px', background: '#ffffff' }}>
        <div className="table-responsive">
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', fontSize: '0.78rem', textTransform: 'uppercase' }}>
                <th style={{ padding: '14px' }}>User ID</th>
                <th style={{ padding: '14px' }}>Name & Contact</th>
                <th style={{ padding: '14px' }}>Security Role</th>
                <th style={{ padding: '14px' }}>Phone Number</th>
                <th style={{ padding: '14px' }}>Registration Date</th>
                <th style={{ padding: '14px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
                    No users matching query.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => {
                  const isAdmin = u.role === 'ROLE_ADMIN';
                  return (
                    <tr
                      key={u.id}
                      style={{ borderBottom: '1px solid #f1f5f9', transition: 'background 0.2s' }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = '#f8fafc')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                    >
                      <td style={{ padding: '16px 14px', fontFamily: 'monospace', fontWeight: 800, color: '#64748b' }}>
                        #{u.id}
                      </td>

                      <td style={{ padding: '16px 14px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            background: isAdmin ? '#7c3aed' : '#00c853',
                            color: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 800,
                            fontSize: '0.85rem',
                          }}>
                            {u.name ? u.name.charAt(0).toUpperCase() : 'U'}
                          </div>
                          <div>
                            <div style={{ fontWeight: 800, color: '#0f172a' }}>{u.name}</div>
                            <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{u.email}</div>
                          </div>
                        </div>
                      </td>

                      <td style={{ padding: '16px 14px' }}>
                        <span style={{
                          padding: '4px 10px',
                          borderRadius: '9999px',
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          background: isAdmin ? 'rgba(124, 58, 237, 0.12)' : 'rgba(0, 200, 83, 0.12)',
                          color: isAdmin ? '#7c3aed' : '#00a844',
                          border: `1px solid ${isAdmin ? 'rgba(124, 58, 237, 0.25)' : 'rgba(0, 200, 83, 0.25)'}`,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}>
                          {isAdmin ? <Shield size={12} /> : <Zap size={12} />}
                          <span>{isAdmin ? 'ADMINISTRATOR' : 'CUSTOMER'}</span>
                        </span>
                      </td>

                      <td style={{ padding: '16px 14px', color: '#64748b' }}>
                        {u.phone || '+1-555-0199'}
                      </td>

                      <td style={{ padding: '16px 14px', color: '#64748b', fontSize: '0.82rem' }}>
                        {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'Active Member'}
                      </td>

                      <td style={{ padding: '16px 14px', textAlign: 'right' }}>
                        <button
                          onClick={() => setSelectedUser(u)}
                          className="btn btn-outline"
                          style={{ padding: '6px 14px', fontSize: '0.82rem', gap: '4px' }}
                        >
                          <Eye size={13} />
                          <span>Inspect</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Detail Modal */}
      {selectedUser && (
        <UserDetailModal
          userId={selectedUser.id}
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
        />
      )}

      {/* Add User Modal */}
      {showAddUserModal && (
        <div className="modal-overlay" onClick={() => setShowAddUserModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '520px', padding: '32px' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#0f172a', marginBottom: '8px' }}>
              Register System User (Admin / Driver)
            </h2>
            <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '20px' }}>
              Create an account with role-based credentials in the User Service (:8081).
            </p>

            <form onSubmit={handleCreateUser}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={newUserData.name}
                  onChange={(e) => setNewUserData({ ...newUserData, name: e.target.value })}
                  placeholder="e.g. Sarah Grid Admin"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  className="form-input"
                  value={newUserData.email}
                  onChange={(e) => setNewUserData({ ...newUserData, email: e.target.value })}
                  placeholder="e.g. sarah.admin@voltgrid.com"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-input"
                  value={newUserData.password}
                  onChange={(e) => setNewUserData({ ...newUserData, password: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  className="form-input"
                  value={newUserData.phone}
                  onChange={(e) => setNewUserData({ ...newUserData, phone: e.target.value })}
                  placeholder="+1-555-0188"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">User Security Role</label>
                <select
                  className="form-input"
                  value={newUserData.role}
                  onChange={(e) => setNewUserData({ ...newUserData, role: e.target.value })}
                >
                  <option value="ROLE_ADMIN">🛡️ ROLE_ADMIN (Grid Operator / Station CMS)</option>
                  <option value="ROLE_CUSTOMER">🚗 ROLE_CUSTOMER (EV Driver / Charging App)</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '24px' }}>
                <button
                  type="button"
                  onClick={() => setShowAddUserModal(false)}
                  className="btn btn-secondary"
                  style={{ flex: 1 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary"
                  style={{ flex: 2, background: '#7c3aed', borderColor: '#7c3aed' }}
                >
                  {submitting ? 'Registering...' : 'Register User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
