import { useState, useEffect } from 'react';
import { SpecialtyService } from '../services/specialty.service';
import type { Specialty, SpecialtyFormData } from '../types/specialty.types';
import styles from './SpecialtiesPage.module.css';

export const SpecialtiesPage = () => {
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSpecialty, setEditingSpecialty] = useState<Specialty | null>(null);
  const [formData, setFormData] = useState<SpecialtyFormData>({
    name: '',
    description: '',
  });

  useEffect(() => {
    loadSpecialties();
  }, []);

  const loadSpecialties = async () => {
    try {
      setIsLoading(true);
      const data = await SpecialtyService.getAll();
      setSpecialties(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Error al cargar especialidades');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingSpecialty) {
        await SpecialtyService.update(editingSpecialty.specialtyId!, formData);
      } else {
        await SpecialtyService.create(formData);
      }
      await loadSpecialties();
      closeModal();
    } catch (err: any) {
      setError(err.message || 'Error al guardar especialidad');
    }
  };

  const handleEdit = (specialty: Specialty) => {
    setEditingSpecialty(specialty);
    setFormData({
      name: specialty.name,
      description: specialty.description,
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Estás seguro de eliminar esta especialidad?')) return;
    try {
      await SpecialtyService.delete(id);
      await loadSpecialties();
    } catch (err: any) {
      setError(err.message || 'Error al eliminar especialidad');
    }
  };

  const openModal = () => {
    setEditingSpecialty(null);
    setFormData({ name: '', description: '' });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingSpecialty(null);
  };

  if (isLoading) {
    return <div className={styles.loading}>Cargando especialidades...</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Especialidades Médicas</h2>
        <button onClick={openModal} className={styles.addButton}>
          + Agregar Especialidad
        </button>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.grid}>
        {specialties.map((specialty) => (
          <div key={specialty.specialtyId} className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>{specialty.name}</h3>
              <span className={styles.icon}>⚕️</span>
            </div>
            <div className={styles.cardBody}>
              <p>{specialty.description}</p>
            </div>
            <div className={styles.cardActions}>
              <button
                onClick={() => handleEdit(specialty)}
                className={styles.editButton}
              >
                Editar
              </button>
              <button
                onClick={() => handleDelete(specialty.specialtyId!)}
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
                {editingSpecialty ? 'Editar Especialidad' : 'Nueva Especialidad'}
              </h3>
              <button onClick={closeModal} className={styles.closeButton}>
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className={styles.form}>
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
              <div className={styles.formGroup}>
                <label>Descripción*</label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={4}
                  required
                />
              </div>
              <div className={styles.formActions}>
                <button type="button" onClick={closeModal} className={styles.cancelButton}>
                  Cancelar
                </button>
                <button type="submit" className={styles.saveButton}>
                  {editingSpecialty ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
