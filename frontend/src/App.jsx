import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AuthProvider, AuthContext } from './AuthContext';
import { ProtectedRoute } from './ProtectedRoute';
import './styles.css';

// Lazy load pages for code-splitting optimization in Vite
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const StudentsPage = React.lazy(() => import('./pages/StudentsPage'));
const StaffPage = React.lazy(() => import('./pages/StaffPage'));
const CoursesPage = React.lazy(() => import('./pages/CoursesPage'));
const GradesPage = React.lazy(() => import('./pages/GradesPage'));
const ProfilePage = React.lazy(() => import('./pages/ProfilePage'));
const NotFound = React.lazy(() => import('./pages/NotFound'));
const Login = React.lazy(() => import('./Login'));

// Loading fallback component
function LoadingSpinner() {
  return (
    <div className="loading">
      <div className="spinner"></div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
          <Nav />
          <main className="main-container">
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route
                  path="/students"
                  element={<ProtectedRoute requiredPermission="read:students"><StudentsPage /></ProtectedRoute>}
                />
                <Route
                  path="/staff"
                  element={<ProtectedRoute requiredPermission="read:all"><StaffPage /></ProtectedRoute>}
                />
                <Route
                  path="/courses"
                  element={<ProtectedRoute requiredPermission="read:curriculum"><CoursesPage /></ProtectedRoute>}
                />
                <Route
                  path="/grades"
                  element={<ProtectedRoute requiredPermission="read:grades"><GradesPage /></ProtectedRoute>}
                />
                <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
                <Route path="/login" element={<Login />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

function Nav() {
  const { user, logout } = React.useContext(AuthContext);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          📚 School Management
        </Link>

        {user ? (
          <>
            <div className="nav-links">
              <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
                Dashboard
              </Link>
              <Link to="/students" className={`nav-link ${isActive('/students') ? 'active' : ''}`}>
                Students
              </Link>
              <Link to="/staff" className={`nav-link ${isActive('/staff') ? 'active' : ''}`}>
                Staff
              </Link>
              <Link to="/courses" className={`nav-link ${isActive('/courses') ? 'active' : ''}`}>
                Courses
              </Link>
              <Link to="/grades" className={`nav-link ${isActive('/grades') ? 'active' : ''}`}>
                Grades
              </Link>
              <Link to="/profile" className={`nav-link ${isActive('/profile') ? 'active' : ''}`}>
                Profile
              </Link>
            </div>

            <div className="nav-user-section">
              <div className="user-info">
                <div className="user-name">{user.full_name || user.email}</div>
                <div className="user-role">{user.role}</div>
              </div>
              <button onClick={logout} className="btn btn-danger">
                Logout
              </button>
            </div>
          </>
        ) : (
          <Link to="/login" className="btn btn-primary" style={{ marginLeft: 'auto' }}>
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

export default App;
