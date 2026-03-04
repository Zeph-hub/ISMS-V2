import React, { useEffect, useState } from 'react';
import axios, { STUDENT_BASE } from '../api';

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [newStudent, setNewStudent] = useState({
    full_name: '',
    email: '',
    student_id: '',
    phone: '',
    address: ''
  });

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get(`${STUDENT_BASE}/students`);
      setStudents(res.data);
    } catch (err) {
      console.error('Failed to load students', err);
      setError('Failed to load students');
    } finally {
      setLoading(false);
    }
  };

  const addStudent = async (e) => {
    e.preventDefault();
    try {
      setError(null);
      const res = await axios.post(`${STUDENT_BASE}/students`, newStudent);
      setStudents((prev) => [...prev, res.data]);
      setNewStudent({ full_name: '', email: '', student_id: '', phone: '', address: '' });
      setSuccess('Student added successfully!');
      setShowForm(false);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      console.error('Failed to create student', err);
      setError('Failed to create student');
    }
  };

  return (
    <div className="page-content">
      <div className="mb-6">
        <h1>Students</h1>
        <p className="text-secondary">Manage and view all enrolled students</p>
      </div>

      {error && <div className="alert alert-error mb-6">{error}</div>}
      {success && <div className="alert alert-success mb-6">{success}</div>}

      {loading ? (
        <div className="loading"><div className="spinner"></div></div>
      ) : (
        <>
          <div className="card mb-6">
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
              <h2 style={{ margin: 0 }}>Student List</h2>
              <button 
                className="btn btn-primary"
                onClick={() => setShowForm(!showForm)}
              >
                {showForm ? '✕ Close' : '+ Add Student'}
              </button>
            </div>
            <div className="card-body">
              {students.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-icon">📚</div>
                  <div className="empty-state-title">No Students Yet</div>
                  <div className="empty-state-description">Start by adding your first student</div>
                </div>
              ) : (
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Student ID</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Address</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map((s) => (
                        <tr key={s.id}>
                          <td><strong>{s.full_name || 'N/A'}</strong></td>
                          <td>{s.student_id}</td>
                          <td>{s.email}</td>
                          <td>{s.phone || '-'}</td>
                          <td>{s.address || '-'}</td>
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
                <h2 style={{ margin: 0 }}>Add New Student</h2>
              </div>
              <form onSubmit={addStudent}>
                <div className="card-body">
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input
                        className="form-input"
                        placeholder="John Doe"
                        value={newStudent.full_name}
                        onChange={(e) => setNewStudent({ ...newStudent, full_name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input
                        className="form-input"
                        placeholder="john@example.com"
                        type="email"
                        value={newStudent.email}
                        onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Student ID *</label>
                      <input
                        className="form-input"
                        placeholder="STU001"
                        value={newStudent.student_id}
                        onChange={(e) => setNewStudent({ ...newStudent, student_id: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone</label>
                      <input
                        className="form-input"
                        placeholder="+254 123 456 789"
                        value={newStudent.phone}
                        onChange={(e) => setNewStudent({ ...newStudent, phone: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Address</label>
                    <input
                      className="form-input"
                      placeholder="123 Main Street, Nairobi"
                      value={newStudent.address}
                      onChange={(e) => setNewStudent({ ...newStudent, address: e.target.value })}
                    />
                  </div>
                </div>
                <div className="card-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Create Student</button>
                </div>
              </form>
            </div>
          )}
        </>
      )}
    </div>
  );
}
