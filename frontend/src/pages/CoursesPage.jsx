import React from 'react';

export default function CoursesPage() {
  return (
    <div className="page-content">
      <div className="mb-6">
        <h1>Courses</h1>
        <p className="text-secondary">Manage curriculum and course offerings</p>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 style={{ margin: 0 }}>Courses</h2>
        </div>
        <div className="card-body">
          <div className="empty-state">
            <div className="empty-state-icon">📖</div>
            <div className="empty-state-title">Courses Coming Soon</div>
            <div className="empty-state-description">Course management features will be available in the next update</div>
          </div>
        </div>
      </div>
    </div>
  );
}
