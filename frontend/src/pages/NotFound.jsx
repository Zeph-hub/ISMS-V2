import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page-content">
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '72px', marginBottom: '16px' }}>404</div>
        <h1 style={{ marginBottom: '8px' }}>Page Not Found</h1>
        <p className="text-secondary mb-6">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn btn-primary">Go Back Home</Link>
      </div>
    </div>
  );
}
