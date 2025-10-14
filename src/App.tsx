import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './features/auth/hooks/useAuth';
import { LoginPage } from './features/auth/components/LoginPage';
import { ProtectedRoute } from './shared/components/ProtectedRoute';
import { DashboardLayout } from './shared/layouts/DashboardLayout';
import { DashboardHome } from './shared/components/DashboardHome';
import { HospitalsPage } from './features/hospitals/components/HospitalsPage';
import { SpecialtiesPage } from './features/specialties/components/SpecialtiesPage';
import { DoctorsPage } from './features/doctors/components/DoctorsPage';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <DashboardHome />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/hospitals"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <HospitalsPage />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/specialties"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <SpecialtiesPage />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/hospital-specialties"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                    <h2>Hospital-Especialidades</h2>
                    <p>Módulo en construcción</p>
                  </div>
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/doctors"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <DoctorsPage />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
