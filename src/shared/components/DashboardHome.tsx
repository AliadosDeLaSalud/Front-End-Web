import { useAuth } from '../../features/auth/hooks/useAuth';
import styles from './DashboardHome.module.css';

export const DashboardHome = () => {
  const { user } = useAuth();

  const stats = [
    {
      title: 'Hospitales',
      value: '0',
      icon: '🏥',
      gradient: 'linear-gradient(135deg, #2FCCC5 0%, #43ADD4 100%)',
    },
    {
      title: 'Especialidades',
      value: '0',
      icon: '⚕️',
      gradient: 'linear-gradient(135deg, #6D96E8 0%, #D194DA 100%)',
    },
    {
      title: 'Médicos',
      value: '0',
      icon: '👨‍⚕️',
      gradient: 'linear-gradient(135deg, #DA8DB7 0%, #F7C2D2 100%)',
    },
    {
      title: 'Relaciones',
      value: '0',
      icon: '🔗',
      gradient: 'linear-gradient(135deg, #FFCD90 0%, #D3C6BE 100%)',
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.welcome}>
        <h2 className={styles.welcomeTitle}>
          ¡Bienvenido, {user?.person.firstName}!
        </h2>
        <p className={styles.welcomeText}>
          Sistema de gestión hospitalaria - Panel de administración
        </p>
      </div>

      <div className={styles.statsGrid}>
        {stats.map((stat, index) => (
          <div
            key={index}
            className={styles.statCard}
            style={{ background: stat.gradient }}
          >
            <div className={styles.statIcon}>{stat.icon}</div>
            <div className={styles.statInfo}>
              <p className={styles.statTitle}>{stat.title}</p>
              <p className={styles.statValue}>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.infoSection}>
        <div className={styles.infoCard}>
          <h3 className={styles.infoTitle}>Módulos disponibles</h3>
          <ul className={styles.moduleList}>
            <li>
              <span className={styles.moduleIcon}>🏥</span>
              <div>
                <strong>Hospitales:</strong> Registra y gestiona información de hospitales
              </div>
            </li>
            <li>
              <span className={styles.moduleIcon}>⚕️</span>
              <div>
                <strong>Especialidades:</strong> Administra especialidades médicas
              </div>
            </li>
            <li>
              <span className={styles.moduleIcon}>🔗</span>
              <div>
                <strong>Hospital-Especialidades:</strong> Relaciona hospitales con sus especialidades
              </div>
            </li>
            <li>
              <span className={styles.moduleIcon}>👨‍⚕️</span>
              <div>
                <strong>Médicos:</strong> Registra médicos y asigna roles
              </div>
            </li>
          </ul>
        </div>

        <div className={styles.infoCard}>
          <h3 className={styles.infoTitle}>Información del usuario</h3>
          <div className={styles.userDetails}>
            <p>
              <strong>Nombre:</strong> {user?.person.firstName} {user?.person.secondName}
            </p>
            <p>
              <strong>Apellidos:</strong> {user?.person.lastName} {user?.person.secondLastName}
            </p>
            <p>
              <strong>Identificación:</strong> {user?.person.identification}
            </p>
            <p>
              <strong>Usuario:</strong> {user?.username}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
