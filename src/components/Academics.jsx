import React from 'react';

function Academics() {
  return (
    <div className="container">
      <section className="academics-page">
        <h1>Programme Académique</h1>
        <p>Notre programme académique rigoureux prépare les élèves à exceller dans tous les domaines.</p>
        
        <div className="academic-grid">
          <article className="academic-card">
            <img src="https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80" alt="Enfants en maternelle apprenant avec des jouets éducatifs" style={{width: '100%', height: '180px', objectFit: 'cover', borderRadius: '12px', marginBottom: '1rem'}} />
            <h3>Maternelle</h3>
            <p>Apprentissage ludique et développement des compétences de base.</p>
          </article>
          <article className="academic-card">
            <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80" alt="Élèves du primaire en classe attentive" style={{width: '100%', height: '180px', objectFit: 'cover', borderRadius: '12px', marginBottom: '1rem'}} />
            <h3>Primaire</h3>
            <p>Fondations solides en mathématiques, sciences et langues.</p>
          </article>
          <article className="academic-card">
            <img src="https://images.unsplash.com/photo-1544717297-fa95b6ee9643?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80" alt="Élèves de collège en laboratoire de sciences" style={{width: '100%', height: '180px', objectFit: 'cover', borderRadius: '12px', marginBottom: '1rem'}} />
            <h3>Collège</h3>
            <p>Préparation aux examens avec un focus sur la pensée critique.</p>
          </article>
          <article className="academic-card">
            <img src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80" alt="Étudiants du lycée étudiant dans la bibliothèque" style={{width: '100%', height: '180px', objectFit: 'cover', borderRadius: '12px', marginBottom: '1rem'}} />
            <h3>Lycée</h3>
            <p>Préparation aux études supérieures et développement professionnel.</p>
          </article>
        </div>

        <h2>Matières enseignées</h2>
        <ul className="subjects-list">
          <li>Mathématiques</li>
          <li>Sciences (Physique, Chimie, Biologie)</li>
          <li>Lettres (Français, Anglais, Histoire-Géographie)</li>
          <li>Arts et Éducation physique</li>
          <li>Technologie et Informatique</li>
        </ul>

        <h2>Évaluations et suivi</h2>
        <p>Évaluations continues, bulletins trimestriels et entretiens individuels pour un suivi personnalisé.</p>

        <h2>Nos enseignants</h2>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '2rem'}}>
          <div style={{textAlign: 'center', background: 'white', padding: '1.5rem', borderRadius: '16px', boxShadow: '0 8px 25px rgba(0,0,0,0.08)'}}>
            <img src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80" alt="Professeur Sarah - Directrice pédagogique" style={{width: '100px', height: '100px', borderRadius: '50%', marginBottom: '1rem', objectFit: 'cover'}} />
            <h4>Professeur Sarah</h4>
            <p style={{color: '#64748b', fontSize: '0.9rem'}}>Directrice pédagogique</p>
            <p style={{fontSize: '0.85rem', color: '#475569'}}>Spécialiste en pédagogie moderne</p>
          </div>
          <div style={{textAlign: 'center', background: 'white', padding: '1.5rem', borderRadius: '16px', boxShadow: '0 8px 25px rgba(0,0,0,0.08)'}}>
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80" alt="Professeur Ahmed - Professeur de mathématiques" style={{width: '100px', height: '100px', borderRadius: '50%', marginBottom: '1rem', objectFit: 'cover'}} />
            <h4>Professeur Ahmed</h4>
            <p style={{color: '#64748b', fontSize: '0.9rem'}}>Mathématiques</p>
            <p style={{fontSize: '0.85rem', color: '#475569'}}>15 ans d'expérience</p>
          </div>
          <div style={{textAlign: 'center', background: 'white', padding: '1.5rem', borderRadius: '16px', boxShadow: '0 8px 25px rgba(0,0,0,0.08)'}}>
            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80" alt="Professeur Leila - Professeur de sciences" style={{width: '100px', height: '100px', borderRadius: '50%', marginBottom: '1rem', objectFit: 'cover'}} />
            <h4>Professeur Leila</h4>
            <p style={{color: '#64748b', fontSize: '0.9rem'}}>Sciences</p>
            <p style={{fontSize: '0.85rem', color: '#475569'}}>Docteur en biologie</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Academics;