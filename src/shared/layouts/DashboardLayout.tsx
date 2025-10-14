import { ReactNode, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../features/auth/hooks/useAuth';
import { AppColors } from '../../core/constants/colors';
import styles from './DashboardLayout.module.css';

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const menuItems = [
    {
      path: '/dashboard',
      label: 'Dashboard',
      icon: '🏠',
    },
    {
      path: '/hospitals',
      label: 'Hospitales',
      icon: '🏥',
    },
    {
      path: '/specialties',
      label: 'Especialidades',
      icon: '⚕️',
    },
    {
      path: '/hospital-specialties',
      label: 'Hospital-Especialidades',
      icon: '🔗',
    },
    {
      path: '/doctors',
      label: 'Médicos',
      icon: '👨‍⚕️',
    },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className={styles.container}>
      <aside className={`${styles.sidebar} ${!isSidebarOpen ? styles.closed : ''}`}>
        <div className={styles.sidebarHeader}>
          <img src="/Logo_Medexa.png" alt="Medexa" className={styles.logo} />
          {isSidebarOpen && <h2 className={styles.brandName}>Medexa</h2>}
        </div>

        <nav className={styles.nav}>
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`${styles.navItem} ${
                location.pathname === item.path ? styles.active : ''
              }`}
            >
              <span className={styles.icon}>{item.icon}</span>
              {isSidebarOpen && <span className={styles.label}>{item.label}</span>}
            </button>
          ))}
        </nav>

        <button
          className={styles.toggleButton}
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          title={isSidebarOpen ? 'Contraer menú' : 'Expandir menú'}
        >
          {isSidebarOpen ? '◀' : '▶'}
        </button>
      </aside>

      <div className={styles.main}>
        <header className={styles.header}>
          <div className={styles.headerContent}>
            <h1 className={styles.pageTitle}>Sistema de Administración</h1>
            <div className={styles.userSection}>
              <div className={styles.userInfo}>
                <p className={styles.userName}>
                  {user?.person.firstName} {user?.person.lastName}
                </p>
                <p className={styles.userRole}>Administrador</p>
              </div>
              <button onClick={handleLogout} className={styles.logoutButton}>
                Cerrar sesión
              </button>
            </div>
          </div>
        </header>

        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
};
