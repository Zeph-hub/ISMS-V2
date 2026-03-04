import React, { useEffect, useState } from 'react';
import axios, { STAFF_BASE } from '../api';

export default function StaffPage() {
  const [staff, setStaff] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [newStaff, setNewStaff] = useState({
    full_name: '',
    email: '',
    employee_id: '',
    role: '',
    phone: '',
    department_id: 1,
    hire_date: ''
  });

  useEffect(() => {
    loadStaff();
  }, []);

  const loadStaff = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get(`${STAFF_BASE}/staff`);
      setStaff(res.data);
    } catch (err) {
      console.error('Failed to load staff', err);
      setError('Failed to load staff');
    } finally {
      setLoading(false);
    }
  };

  const addStaff = async (e) => {
    e.preventDefault();
    try {
      setError(null);
      const res = await axios.post(`${STAFF_BASE}/staff`, newStaff);
      setStaff((prev) => [...prev, res.data]);
      setNewStaff({ full_name: '', email: '', employee_id: '', role: '', phone: '', department_id: 1, hire_date: '' });
      setSuccess('Staff member added successfully!');
      setShowForm(false);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      console.error('Failed to create staff', err);
      setError('Failed to create staff');
    }
  };

  return (
    <div className="page-content">
      <div className="mb-6">
        <h1>Staff Management</h1>
        <p className="text-secondary">Manage and view all staff members</p>
      </div>

      {error && <div className="alert alert-error mb-6">{error}</div>}
      {success && <div className="alert alert-success mb-6">{success}</div>}

      {loading ? (
        <div className="loading"><div className="spinner"></div></div>
      ) : (
        <>
          <div className="card mb-6">
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
              <h2 style={{ margin: 0 }}>Staff List</h2>
              <button 
                className="btn btn-primary"
                onClick={() => setShowForm(!showForm)}
              >
                {showForm ? '✕ Close' : '+ Add Staff'}
              </button>
            </div>
            <div className="card-body">
              {staff.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-icon">👥</div>
                  <div className="empty-state-title">No Staff Members</div>
                  <div className="empty-state-description">Start by adding your first staff member</div>
                </div>
              ) : (
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Employee ID</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Phone</th>
                        <th>Hire Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {staff.map((s) => (
                        <tr key={s.id}>
                          <td><strong>{s.full_name || 'N/A'}</strong></td>
                          <td>{s.employee_id}</td>
                          <td>{s.email}</td>
                          <td><span style={{ backgroundColor: 'var(--bg-primary)', padding: '4px 8px', borderRadius: '4px' }}>{s.role || '-'}</span></td>
                          <td>{s.phone || '-'}</td>
                          <td>{s.hire_date ? new Date(s.hire_date).toLocaleDateString() : '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {showForm && (
            <div className="card">
              <div className="card-header">
                <h2 style={{ margin: 0 }}>Add New Staff Member</h2>
              </div>
              <form onSubmit={addStaff}>
                <div className="card-body">
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input
                        className="form-input"
                        placeholder="Jane Smith"
                        value={newStaff.full_name}
                        onChange={(e) => setNewStaff({ ...newStaff, full_name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input
                        className="form-input"
                        placeholder="jane@example.com"
                        type="email"
                        value={newStaff.email}
                        onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Employee ID *</label>
                      <input
                        className="form-input"
                        placeholder="EMP001"
                        value={newStaff.employee_id}
                        onChange={(e) => setNewStaff({ ...newStaff, employee_id: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Role</label>
                      <input
                        className="form-input"
                        placeholder="Teacher"
                        value={newStaff.role}
                        onChange={(e) => setNewStaff({ ...newStaff, role: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Phone</label>
                      <input
                        className="form-input"
                        placeholder="+254 123 456 789"
                        value={newStaff.phone}
                        onChange={(e) => setNewStaff({ ...newStaff, phone: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Hire Date</label>
                      <input
                        className="form-input"
                        type="date"
                        value={newStaff.hire_date}
                        onChange={(e) => setNewStaff({ ...newStaff, hire_date: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
                <div className="card-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Add Staff Member</button>
                </div>
              </form>
            </div>
          )}
        </>
      )}
    </div>
  );
}
