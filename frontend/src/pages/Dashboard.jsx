import React, { useContext, useEffect, useState } from 'react';
import axios, { STUDENT_BASE, STAFF_BASE } from '../api';
import { AuthContext } from '../AuthContext';

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ students: 0, staff: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadStats() {
      try {
        setLoading(true);
        const sres = await axios.get(`${STUDENT_BASE}/students`);
        const stf = await axios.get(`${STAFF_BASE}/staff`);
        setStats({ 
          students: sres.data.length, 
          staff: stf.data.length 
        });
      } catch (err) {
        console.error('failed to load stats', err);
        setError('Failed to load statistics');
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  return (
    <div className="page-content">
      {/* Welcome Section */}
      <div className="mb-6">
        <h1>Welcome back! 👋</h1>
        {user && (
          <p className="text-secondary" style={{ marginTop: '4px' }}>
            {user.full_name || user.email} • <strong>{user.role}</strong>
          </p>
        )}
      </div>

      {/* Error Alert */}
      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-3 mb-6">
        <div className="stat-card">
          <div className="stat-label">Total Students</div>
          <div className="stat-value">
            {loading ? '...' : stats.students}
          </div>
          <div className="stat-change">📚 Enrolled</div>
        </div>

        <div className="stat-card secondary">
          <div className="stat-label">Total Staff</div>
          <div className="stat-value">
            {loading ? '...' : stats.staff}
          </div>
          <div className="stat-change">👥 Members</div>
        </div>

        <div className="stat-card warning">
          <div className="stat-label">System Status</div>
          <div className="stat-value">✓</div>
          <div className="stat-change">All Services Running</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card mb-6">
        <div className="card-header">
          <h2>Quick Actions</h2>
        </div>
        <div className="card-body">
          <div className="grid grid-cols-4" style={{ gap: '12px' }}>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              📊 View Reports
            </button>
            <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
              📝 Create Assignment
            </button>
            <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
              👤 Manage Users
            </button>
            <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
              ⚙️ Settings
            </button>
          </div>
        </div>
      </div>

      {/* System Overview */}
      <div className="card">
        <div className="card-header">
          <h2>System Overview</h2>
        </div>
        <div className="card-body">
          <div className="grid grid-cols-2">
            <div>
              <p className="text-sm text-secondary mb-2">Student Enrollment</p>
              <div style={{
                width: '100%',
                height: '8px',
                backgroundColor: 'var(--border-color)',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  height: '100%',
                  width: '72%',
                  backgroundColor: 'var(--primary-color)',
                  transition: 'width 0.3s ease'
                }}></div>
              </div>
              <p className="text-sm mt-2">72% Capacity</p>
            </div>
            <div>
              <p className="text-sm text-secondary mb-2">Staff Utilization</p>
              <div style={{
                width: '100%',
                height: '8px',
                backgroundColor: 'var(--border-color)',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  height: '100%',
                  width: '85%',
                  backgroundColor: 'var(--secondary-color)',
                  transition: 'width 0.3s ease'
                }}></div>
              </div>
              <p className="text-sm mt-2">85% Capacity</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
