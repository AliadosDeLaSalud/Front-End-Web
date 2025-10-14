import { useState, useEffect } from 'react';
import { DoctorService } from '../services/doctor.service';
import { HospitalService } from '../../hospitals/services/hospital.service';
import { SpecialtyService } from '../../specialties/services/specialty.service';
import type { Doctor, DoctorFormData, Person } from '../types/doctor.types';
import type { Hospital } from '../../hospitals/types/hospital.types';
import type { Specialty } from '../../specialties/types/specialty.types';
import styles from './DoctorsPage.module.css';

export const DoctorsPage = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [persons, setPersons] = useState<Person[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState<DoctorFormData>({
    personId: 0,
    specialtyId: 0,
    hospitalId: 0,
    licenseNumber: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [doctorsData, hospitalsData, specialtiesData, personsData] = await Promise.all([
        DoctorService.getAll(),
        HospitalService.getAll(),
        SpecialtyService.getAll(),
        DoctorService.getAllPersons(),
      ]);
      setDoctors(doctorsData);
      setHospitals(hospitalsData);
      setSpecialties(specialtiesData);
      setPersons(personsData);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Error al cargar datos');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingDoctor) {
        await DoctorService.update(editingDoctor.doctorId!, formData);
      } else {
        await DoctorService.create(formData);
      }
      await loadData();
      closeModal();
    } catch (err: any) {
      setError(err.message || 'Error al guardar médico');
    }
  };

  const handleEdit = (doctor: Doctor) => {
    setEditingDoctor(doctor);
    setFormData({
      personId: doctor.personId,
      specialtyId: doctor.specialtyId,
      hospitalId: doctor.hospitalId,
      licenseNumber: doctor.licenseNumber,
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Estás seguro de eliminar este médico?')) return;
    try {
      await DoctorService.delete(id);
      await loadData();
    } catch (err: any) {
      setError(err.message || 'Error al eliminar médico');
    }
  };

  const openModal = () => {
    setEditingDoctor(null);
    setFormData({
      personId: 0,
      specialtyId: 0,
      hospitalId: 0,
      licenseNumber: '',
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingDoctor(null);
    setSearchQuery('');
  };

  const filteredPersons = persons.filter(
    (person) =>
      person.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      person.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      person.identification.includes(searchQuery)
  );

  const getHospitalName = (id: number) => {
    return hospitals.find((h) => h.hospitalId === id)?.name || 'N/A';
  };

  const getSpecialtyName = (id: number) => {
    return specialties.find((s) => s.specialtyId === id)?.name || 'N/A';
  };

  const getPersonName = (id: number) => {
    const person = persons.find((p) => p.personId === id);
    return person
      ? `${person.firstName} ${person.lastName}`
      : 'N/A';
  };

  if (isLoading) {
    return <div className={styles.loading}>Cargando datos...</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Gestión de Médicos</h2>
        <button onClick={openModal} className={styles.addButton}>
          + Agregar Médico
        </button>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.grid}>
        {doctors.map((doctor) => (
          <div key={doctor.doctorId} className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>{getPersonName(doctor.personId)}</h3>
              <span className={styles.icon}>👨‍⚕️</span>
            </div>
            <div className={styles.cardBody}>
              <p>
                <strong>Licencia:</strong> {doctor.licenseNumber}
              </p>
              <p>
                <strong>Especialidad:</strong> {getSpecialtyName(doctor.specialtyId)}
              </p>
              <p>
                <strong>Hospital:</strong> {getHospitalName(doctor.hospitalId)}
              </p>
            </div>
            <div className={styles.cardActions}>
              <button
                onClick={() => handleEdit(doctor)}
                className={styles.editButton}
              >
                Editar
              </button>
              <button
                onClick={() => handleDelete(doctor.doctorId!)}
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
                {editingDoctor ? 'Editar Médico' : 'Nuevo Médico'}
              </h3>
              <button onClick={closeModal} className={styles.closeButton}>
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label>Buscar Persona*</label>
                <input
                  type="text"
                  placeholder="Buscar por nombre o identificación..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={styles.searchInput}
                />
                {searchQuery && (
                  <div className={styles.searchResults}>
                    {filteredPersons.length > 0 ? (
                      filteredPersons.slice(0, 5).map((person) => (
                        <div
                          key={person.personId}
                          className={`${styles.searchItem} ${
                            formData.personId === person.personId ? styles.selected : ''
                          }`}
                          onClick={() => {
                            setFormData({ ...formData, personId: person.personId });
                            setSearchQuery('');
                          }}
                        >
                          <div>
                            <strong>
                              {person.firstName} {person.lastName}
                            </strong>
                            <br />
                            <small>{person.identification}</small>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className={styles.noResults}>No se encontraron personas</div>
                    )}
                  </div>
                )}
                {formData.personId > 0 && !searchQuery && (
                  <div className={styles.selectedPerson}>
                    Persona seleccionada: {getPersonName(formData.personId)}
                  </div>
                )}
              </div>

              <div className={styles.formGroup}>
                <label>Número de Licencia*</label>
                <input
                  type="text"
                  value={formData.licenseNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, licenseNumber: e.target.value })
                  }
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>Especialidad*</label>
                <select
                  value={formData.specialtyId}
                  onChange={(e) =>
                    setFormData({ ...formData, specialtyId: Number(e.target.value) })
                  }
                  required
                >
                  <option value={0}>Selecciona una especialidad</option>
                  {specialties.map((specialty) => (
                    <option key={specialty.specialtyId} value={specialty.specialtyId}>
                      {specialty.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>Hospital*</label>
                <select
                  value={formData.hospitalId}
                  onChange={(e) =>
                    setFormData({ ...formData, hospitalId: Number(e.target.value) })
                  }
                  required
                >
                  <option value={0}>Selecciona un hospital</option>
                  {hospitals.map((hospital) => (
                    <option key={hospital.hospitalId} value={hospital.hospitalId}>
                      {hospital.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.formActions}>
                <button type="button" onClick={closeModal} className={styles.cancelButton}>
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={styles.saveButton}
                  disabled={formData.personId === 0}
                >
                  {editingDoctor ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
