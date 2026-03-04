import React from 'react';

export default function GradesPage() {
  return (
    <div className="page-content">
      <div className="mb-6">
        <h1>Grades</h1>
        <p className="text-secondary">Track and manage student grades</p>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 style={{ margin: 0 }}>Student Grades</h2>
        </div>
        <div className="card-body">
          <div className="empty-state">
            <div className="empty-state-icon">📊</div>
            <div className="empty-state-title">Grades Coming Soon</div>
            <div className="empty-state-description">Grade management and reporting features will be available in the next update</div>
          </div>
        </div>
      </div>
    </div>
  );
}
