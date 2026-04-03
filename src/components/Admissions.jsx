import React, { useState } from 'react';
import { admissionsAPI } from '../services/api';

function Admissions() {
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    email: '',
    phone: '',
    grade: '',
    address: '',
    birthDate: '',
    previousSchool: '',
    medicalInfo: '',
    parentOccupation: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');
    setSubmitMessage('');

    try {
      // Map form data to API format
      const apiData = {
        parent_name: formData.parentName,
        child_name: formData.childName,
        email: formData.email,
        phone: formData.phone,
        grade: formData.grade,
        address: formData.address,
        birth_date: formData.birthDate,
        previous_school: formData.previousSchool,
        medical_info: formData.medicalInfo,
        parent_occupation: formData.parentOccupation
      };

      const response = await admissionsAPI.submitApplication(apiData);

      setSubmitMessage('Votre demande d\'admission a été soumise avec succès ! Nous vous contacterons sous 48 heures.');
      setFormData({
        parentName: '',
        childName: '',
        email: '',
        phone: '',
        grade: '',
        address: '',
        birthDate: '',
        previousSchool: '',
        medicalInfo: '',
        parentOccupation: ''
      });

    } catch (error) {
      console.error('Admission submission error:', error);
      setSubmitError(error.message || 'Une erreur s\'est produite lors de la soumission. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container">
      <section className="admissions-page">
        <h1>Admissions</h1>
        <p>Rejoignez notre communauté éducative. Les inscriptions sont ouvertes pour l'année scolaire 2026-2027.</p>

        <div className="admissions-info">
          <div style={{marginBottom: '2rem'}}>
            <img src="https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300&q=80" alt="Famille heureuse visitant l'école" style={{width: '100%', height: '250px', objectFit: 'cover', borderRadius: '16px', marginBottom: '1.5rem', boxShadow: '0 8px 25px rgba(0,0,0,0.1)'}} />
          </div>
          <h2>Processus d'admission</h2>
          <ol>
            <li>Remplissez le formulaire en ligne</li>
            <li>Entretien avec la direction</li>
            <li>Visite du campus</li>
            <li>Confirmation d'admission</li>
          </ol>

          <h2>Frais de scolarité</h2>
          <ul>
            <li>Maternelle : 25 000 MAD/an</li>
            <li>Primaire : 30 000 MAD/an</li>
            <li>Collège : 35 000 MAD/an</li>
            <li>Lycée : 40 000 MAD/an</li>
          </ul>

          <h2>Documents requis</h2>
          <ul>
            <li>Copie du certificat de naissance</li>
            <li>Bulletins scolaires des 2 dernières années</li>
            <li>Certificat médical</li>
            <li>Photos d'identité</li>
          </ul>
        </div>

        <div className="admission-form-section">
          <h2>Formulaire d'inscription</h2>

          {submitMessage && (
            <div style={{
              background: '#d4edda',
              color: '#155724',
              padding: '15px',
              borderRadius: '8px',
              marginBottom: '20px',
              border: '1px solid #c3e6cb'
            }}>
              {submitMessage}
            </div>
          )}

          {submitError && (
            <div style={{
              background: '#f8d7da',
              color: '#721c24',
              padding: '15px',
              borderRadius: '8px',
              marginBottom: '20px',
              border: '1px solid #f5c6cb'
            }}>
              {submitError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="admission-form">
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px'}}>
              <input
                type="text"
                name="parentName"
                placeholder="Nom du parent/tuteur"
                value={formData.parentName}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="childName"
                placeholder="Nom de l'enfant"
                value={formData.childName}
                onChange={handleChange}
                required
              />
            </div>

            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px'}}>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Téléphone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px'}}>
              <select
                name="grade"
                value={formData.grade}
                onChange={handleChange}
                required
              >
                <option value="">Sélectionnez le niveau</option>
                <option value="maternelle">Maternelle</option>
                <option value="primaire">Primaire</option>
                <option value="college">Collège</option>
                <option value="lycee">Lycée</option>
              </select>
              <input
                type="date"
                name="birthDate"
                placeholder="Date de naissance de l'enfant"
                value={formData.birthDate}
                onChange={handleChange}
              />
            </div>

            <input
              type="text"
              name="address"
              placeholder="Adresse complète"
              value={formData.address}
              onChange={handleChange}
            />

            <input
              type="text"
              name="previousSchool"
              placeholder="École précédente (si applicable)"
              value={formData.previousSchool}
              onChange={handleChange}
            />

            <input
              type="text"
              name="parentOccupation"
              placeholder="Profession du parent/tuteur"
              value={formData.parentOccupation}
              onChange={handleChange}
            />

            <textarea
              name="medicalInfo"
              placeholder="Informations médicales importantes (allergies, conditions spéciales, etc.)"
              value={formData.medicalInfo}
              onChange={handleChange}
              rows="3"
            ></textarea>

            <button
              type="submit"
              className="btn-primary"
              disabled={isSubmitting}
              style={{
                opacity: isSubmitting ? 0.7 : 1,
                cursor: isSubmitting ? 'not-allowed' : 'pointer'
              }}
            >
              {isSubmitting ? 'Envoi en cours...' : 'Soumettre la demande'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Admissions;