import React from 'react';

function About() {
  return (
    <div className="container">
      <section className="about-page">
        <h1>À propos de l'École Excellence</h1>
        <div className="about-content">
          <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80" alt="Campus de l'école" className="about-main-image" />
          <p>L'École Excellence est une institution éducative de premier plan dédiée à l'excellence académique et au développement holistique des élèves. Fondée en 2000, notre école s'engage à fournir un environnement d'apprentissage stimulant qui prépare les étudiants aux défis du monde moderne.</p>
          <h2>Notre mission</h2>
          <p>Former des leaders responsables, créatifs et curieux, capables de contribuer positivement à la société. Nous croyons en l'éducation inclusive qui valorise chaque élève et encourage l'épanouissement personnel.</p>
          <h2>Nos valeurs</h2>
          <ul>
            <li>Excellence académique</li>
            <li>Intégrité et respect</li>
            <li>Innovation pédagogique</li>
            <li>Engagement communautaire</li>
          </ul>
          <h2>Équipe pédagogique</h2>
          <p>Notre équipe d'enseignants qualifiés et passionnés apporte une richesse d'expériences et d'expertises diverses. Chaque membre de notre personnel est dédié à soutenir le développement de chaque élève.</p>

          <h2>Rencontrez notre équipe</h2>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginTop: '2rem'}}>
            <div style={{textAlign: 'center', background: 'white', padding: '2rem', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.08)'}}>
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80" alt="Directeur Mohamed Alaoui" style={{width: '120px', height: '120px', borderRadius: '50%', marginBottom: '1rem', objectFit: 'cover'}} />
              <h4>Mohamed Alaoui</h4>
              <p style={{color: '#2563eb', fontWeight: '600'}}>Directeur</p>
              <p style={{fontSize: '0.9rem', color: '#64748b'}}>Visionnaire éducatif avec 20 ans d'expérience</p>
            </div>
            <div style={{textAlign: 'center', background: 'white', padding: '2rem', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.08)'}}>
              <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80" alt="Directrice adjointe Fatima Zahra" style={{width: '120px', height: '120px', borderRadius: '50%', marginBottom: '1rem', objectFit: 'cover'}} />
              <h4>Fatima Zahra</h4>
              <p style={{color: '#2563eb', fontWeight: '600'}}>Directrice adjointe</p>
              <p style={{fontSize: '0.9rem', color: '#64748b'}}>Spécialiste en pédagogie inclusive</p>
            </div>
            <div style={{textAlign: 'center', background: 'white', padding: '2rem', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.08)'}}>
              <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80" alt="Coordinateur pédagogique Youssef Bennani" style={{width: '120px', height: '120px', borderRadius: '50%', marginBottom: '1rem', objectFit: 'cover'}} />
              <h4>Youssef Bennani</h4>
              <p style={{color: '#2563eb', fontWeight: '600'}}>Coordinateur pédagogique</p>
              <p style={{fontSize: '0.9rem', color: '#64748b'}}>Expert en développement curriculaire</p>
            </div>
          </div>

          <h2>Nos installations</h2>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '2rem'}}>
            <img src="https://images.unsplash.com/photo-1544717297-fa95b6ee9643?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80" alt="Laboratoire de sciences moderne" style={{width: '100%', height: '200px', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)'}} />
            <img src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80" alt="Bibliothèque spacieuse et moderne" style={{width: '100%', height: '200px', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)'}} />
            <img src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80" alt="Terrain de sport et gymnase" style={{width: '100%', height: '200px', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)'}} />
            <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250&q=80" alt="Salle informatique équipée" style={{width: '100%', height: '200px', objectFit: 'cover', borderRadius: '16px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)'}} />
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;