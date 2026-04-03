import React from 'react';
import NewsletterSignup from './NewsletterSignup';

function Home() {
  console.log('Home component is rendering');
  return (
    <div style={{ backgroundColor: '#f4f8ff', color: '#0f2a47', minHeight: '100vh', padding: '20px' }}>
      <section id="home" className="hero-section fade-in">
        <div className="container hero-grid">
          <div className="hero-text">
            <p className="eyebrow">Bienvenue à l'École Excellence</p>
            <h1>Empowering Future Leaders</h1>
            <p>Un environnement d'apprentissage stimulant pour tous les âges, fondé sur la confiance, le savoir et l'épanouissement.</p>
            <a className="btn-primary" href="#admissions">Enroll Now</a>
          </div>
          <div className="hero-visual">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80" alt="Étudiants souriants en classe" className="hero-image" />
          </div>
        </div>
      </section>

      <section className="features container fade-in delayed">
        <article className="card">
          <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80" alt="Salle de classe moderne avec élèves attentifs" style={{width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px', marginBottom: '1rem'}} />
          <h3>Academic Excellence</h3>
          <p>Programme solide et enseignants certifiés pour garantir le succès à chaque niveau scolaire.</p>
        </article>
        <article className="card">
          <img src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80" alt="Enfants participant à des activités sportives" style={{width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px', marginBottom: '1rem'}} />
          <h3>Extracurricular Activities</h3>
          <p>Clubs, sports, arts et sciences pour développer talents, esprit d'équipe et créativité.</p>
        </article>
        <article className="card">
          <img src="https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80" alt="Campus sécurisé avec surveillance" style={{width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px', marginBottom: '1rem'}} />
          <h3>Safe Learning Environment</h3>
          <p>Surveillance, infrastructures modernes et soutien émotionnel pour la sérénité des familles.</p>
        </article>
      </section>

      <section id="events" className="container section-light fade-in delayed">
        <h2>Événements à venir</h2>
        <ul className="event-list">
          <li>
            <strong>Salon des sciences</strong> - 14 mai
            <p>Exposez vos projets et découvrez l'innovation collaborative.</p>
          </li>
          <li>
            <strong>Journée portes ouvertes</strong> - 21 mai
            <p>Visite guidée du campus et rencontre avec les enseignants.</p>
          </li>
          <li>
            <strong>Fête de fin d'année</strong> - 28 juin
            <p>Spectacles, remise des diplômes et célébrations familiales.</p>
          </li>
        </ul>
      </section>

      <section id="about" className="container about-section fade-in delayed">
        <h2>À propos de nous</h2>
        <div className="about-grid">
          <p>Depuis 2000, l'École Excellence accompagne les familles avec un programme pédagogique innovant et inclusif. Notre mission est de former des citoyens curieux, responsables et autonomes, prêts pour les défis du monde de demain.</p>
          <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80" alt="Campus de l'école avec bâtiments modernes" className="about-image" />
        </div>
      </section>

      <section id="testimonials" className="container section-light">
        <h2>Avis des parents</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <img src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80" alt="Portrait de Fatima B." style={{width: '60px', height: '60px', borderRadius: '50%', marginBottom: '1rem', objectFit: 'cover'}} />
            <div className="rating">★★★★★</div>
            <p>"L'École Excellence a transformé l'éducation de mon enfant. Les enseignants sont dévoués et le programme est excellent."</p>
            <cite>- Fatima B., Parent d'élève</cite>
          </div>
          <div className="testimonial-card">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80" alt="Portrait d'Ahmed K." style={{width: '60px', height: '60px', borderRadius: '50%', marginBottom: '1rem', objectFit: 'cover'}} />
            <div className="rating">★★★★★</div>
            <p>"Environnement sécurisant et stimulant. Mon fils adore les activités extrascolaires."</p>
            <cite>- Ahmed K., Parent d'élève</cite>
          </div>
          <div className="testimonial-card">
            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80" alt="Portrait de Leila M." style={{width: '60px', height: '60px', borderRadius: '50%', marginBottom: '1rem', objectFit: 'cover'}} />
            <div className="rating">★★★★☆</div>
            <p>"Très satisfaite de la qualité de l'enseignement et du soutien apporté aux élèves."</p>
            <cite>- Leila M., Parent d'élève</cite>
          </div>
        </div>
      </section>

      <section id="gallery" className="container section-light">
        <h2>Vie à l'École Excellence</h2>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '2rem'}}>
          <img src="https://images.unsplash.com/photo-1544717297-fa95b6ee9643?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" alt="Laboratoire de sciences avec élèves expérimentant" style={{width: '100%', height: '250px', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)'}} />
          <img src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" alt="Bibliothèque avec élèves lisant" style={{width: '100%', height: '250px', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)'}} />
          <img src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" alt="Terrain de sport avec élèves jouant" style={{width: '100%', height: '250px', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)'}} />
          <img src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" alt="Cérémonie de remise des diplômes" style={{width: '100%', height: '250px', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)'}} />
          <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" alt="Campus moderne avec bâtiments scolaires" style={{width: '100%', height: '250px', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)'}} />
          <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" alt="Salle informatique avec élèves travaillant" style={{width: '100%', height: '250px', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)'}} />
        </div>
      </section>

      <section id="newsletter" className="container section-light">
        <h2>Restez informé</h2>
        <p>Inscrivez-vous à notre newsletter pour recevoir les dernières actualités, événements et informations importantes de l'École Excellence.</p>
        <NewsletterSignup />
      </section>
    </div>
  );
}

export default Home;