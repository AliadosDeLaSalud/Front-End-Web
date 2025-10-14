import { useState, useEffect } from 'react';
import { HospitalService } from '../services/hospital.service';
import type { Hospital, HospitalFormData } from '../types/hospital.types';
import styles from './HospitalsPage.module.css';

export const HospitalsPage = () => {
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingHospital, setEditingHospital] = useState<Hospital | null>(null);
  const [formData, setFormData] = useState<HospitalFormData>({
    name: '',
    address: '',
    phone: '',
    email: '',
    city: '',
    state: '',
    country: '',
    postalCode: '',
  });

  useEffect(() => {
    loadHospitals();
  }, []);

  const loadHospitals = async () => {
    try {
      setIsLoading(true);
      const data = await HospitalService.getAll();
      setHospitals(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Error al cargar hospitales');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingHospital) {
        await HospitalService.update(editingHospital.hospitalId!, formData);
      } else {
        await HospitalService.create(formData);
      }
      await loadHospitals();
      closeModal();
    } catch (err: any) {
      setError(err.message || 'Error al guardar hospital');
    }
  };

  const handleEdit = (hospital: Hospital) => {
    setEditingHospital(hospital);
    setFormData({
      name: hospital.name,
      address: hospital.address,
      phone: hospital.phone,
      email: hospital.email,
      city: hospital.city,
      state: hospital.state,
      country: hospital.country,
      postalCode: hospital.postalCode || '',
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Estás seguro de eliminar este hospital?')) return;
    try {
      await HospitalService.delete(id);
      await loadHospitals();
    } catch (err: any) {
      setError(err.message || 'Error al eliminar hospital');
    }
  };

  const openModal = () => {
    setEditingHospital(null);
    setFormData({
      name: '',
      address: '',
      phone: '',
      email: '',
      city: '',
      state: '',
      country: '',
      postalCode: '',
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingHospital(null);
  };

  if (isLoading) {
    return <div className={styles.loading}>Cargando hospitales...</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Gestión de Hospitales</h2>
        <button onClick={openModal} className={styles.addButton}>
          + Agregar Hospital
        </button>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.grid}>
        {hospitals.map((hospital) => (
          <div key={hospital.hospitalId} className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>{hospital.name}</h3>
              <span className={styles.hospitalIcon}>🏥</span>
            </div>
            <div className={styles.cardBody}>
              <p>
                <strong>Dirección:</strong> {hospital.address}
              </p>
              <p>
                <strong>Ciudad:</strong> {hospital.city}, {hospital.state}
              </p>
              <p>
                <strong>Teléfono:</strong> {hospital.phone}
              </p>
              <p>
                <strong>Email:</strong> {hospital.email}
              </p>
            </div>
            <div className={styles.cardActions}>
              <button
                onClick={() => handleEdit(hospital)}
                className={styles.editButton}
              >
                Editar
              </button>
              <button
                onClick={() => handleDelete(hospital.hospitalId!)}
                className={styles.deleteButton}
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>
                {editingHospital ? 'Editar Hospital' : 'Nuevo Hospital'}
              </h3>
              <button onClick={closeModal} className={styles.closeButton}>
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Nombre*</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Dirección*</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Ciudad*</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Estado*</label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) =>
                      setFormData({ ...formData, state: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>País*</label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) =>
                      setFormData({ ...formData, country: e.target.value })
                    }
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Código Postal</label>
                  <input
                    type="text"
                    value={formData.postalCode}
                    onChange={(e) =>
                      setFormData({ ...formData, postalCode: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Teléfono*</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Email*</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
              <div className={styles.formActions}>
                <button type="button" onClick={closeModal} className={styles.cancelButton}>
                  Cancelar
                </button>
                <button type="submit" className={styles.saveButton}>
                  {editingHospital ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
