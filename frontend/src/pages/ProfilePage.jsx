import React, { useContext } from 'react';
import { AuthContext } from '../AuthContext';

export default function ProfilePage() {
  const { user } = useContext(AuthContext);
  if (!user) return <div className="loading"><div className="spinner"></div></div>;
  
  return (
    <div className="page-content">
      <div className="mb-6">
        <h1>Your Profile</h1>
        <p className="text-secondary">Manage your account information</p>
      </div>

      <div className="grid grid-cols-2">
        <div className="card">
          <div className="card-header">
            <h2 style={{ margin: 0 }}>Profile Information</h2>
          </div>
          <div className="card-body">
            <div className="mb-4">
              <div className="text-sm text-secondary mb-1">Full Name</div>
              <div className="text-lg" style={{ fontWeight: 600 }}>{user.full_name || 'Not set'}</div>
            </div>
            <div className="mb-4">
              <div className="text-sm text-secondary mb-1">Email Address</div>
              <div className="text-lg" style={{ fontWeight: 600 }}>{user.email}</div>
            </div>
            <div className="mb-4">
              <div className="text-sm text-secondary mb-1">User Role</div>
              <span style={{
                backgroundColor: 'var(--primary-color)',
                color: 'white',
                padding: '6px 12px',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: 600,
                display: 'inline-block'
              }}>
                {user.role}
              </span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 style={{ margin: 0 }}>Account Settings</h2>
          </div>
          <div className="card-body">
            <div className="mb-4">
              <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                Change Password
              </button>
            </div>
            <div className="mb-4">
              <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                Two-Factor Authentication
              </button>
            </div>
            <div>
              <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                Notification Preferences
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
