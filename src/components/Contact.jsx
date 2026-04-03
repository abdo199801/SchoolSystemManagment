import React, { useState } from 'react';
import { contactsAPI } from '../services/api';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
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
      const response = await contactsAPI.submitContact(formData);

      setSubmitMessage('Votre message a été envoyé avec succès ! Nous vous contacterons bientôt.');
      setFormData({ name: '', email: '', subject: '', message: '' });

    } catch (error) {
      console.error('Contact submission error:', error);
      setSubmitError(error.message || 'Une erreur s\'est produite lors de l\'envoi. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container">
      <section className="contact-page">
        <h1>Contactez-nous</h1>
        <div className="contact-content">
          <div className="contact-info">
            <h2>Informations de contact</h2>
            <div style={{marginBottom: '2rem'}}>
              <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=300&q=80" alt="Entrée principale de l'École Excellence" style={{width: '100%', height: '200px', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)'}} />
            </div>
            <p><strong>Adresse :</strong> 123 Avenue de la Connaissance, Ville</p>
            <p><strong>Téléphone :</strong> +212 600 000 001</p>
            <p><strong>Email :</strong> contact@ecoleexcellence.ma</p>
            <p><strong>Horaires :</strong> Lun-Ven 8h-18h, Sam 8h-12h</p>
            
            <h3>Nous trouver</h3>
            <div className="map-placeholder">
              <p>Carte interactive ici</p>
            </div>
          </div>

          <div className="contact-form-section">
            <h2>Envoyez-nous un message</h2>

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

            <form onSubmit={handleSubmit} className="contact-form">
              <input
                type="text"
                name="name"
                placeholder="Votre nom"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Votre email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="subject"
                placeholder="Sujet du message"
                value={formData.subject}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                placeholder="Votre message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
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
                {isSubmitting ? 'Envoi en cours...' : 'Envoyer'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;