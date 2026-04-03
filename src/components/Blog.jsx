import React from 'react';

function Blog() {
  return (
    <main className="container blog-page">
      <section>
        <h1>Notre Blog</h1>
        <p>Découvrez les dernières nouvelles, événements et conseils éducatifs de l'École Excellence.</p>

        <div className="blog-posts">
          <article className="blog-post">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300&q=80" alt="Étudiants travaillant ensemble" className="blog-image" />
            <div className="blog-content">
              <h2>Préparation à la rentrée scolaire 2026</h2>
              <p className="blog-meta">Publié le 15 août 2026 par Équipe pédagogique</p>
              <p>La rentrée approche ! Découvrez nos conseils pour une transition en douceur vers la nouvelle année scolaire. Préparez vos enfants avec nos activités d'été et nos programmes d'orientation.</p>
              <a href="#" className="btn-primary">Lire la suite</a>
            </div>
          </article>

          <article className="blog-post">
            <img src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300&q=80" alt="Cérémonie de remise des diplômes" className="blog-image" />
            <div className="blog-content">
              <h2>Célébration des succès académiques 2025</h2>
              <p className="blog-meta">Publié le 30 juin 2026 par Direction</p>
              <p>Une année exceptionnelle s'achève avec des résultats remarquables. Félicitations à tous nos diplômés et à leurs familles pour leur engagement et leur réussite.</p>
              <a href="#" className="btn-primary">Lire la suite</a>
            </div>
          </article>

          <article className="blog-post">
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300&q=80" alt="Activités sportives" className="blog-image" />
            <div className="blog-content">
              <h2>Importance des activités extrascolaires</h2>
              <p className="blog-meta">Publié le 10 juillet 2026 par Professeur Ahmed</p>
              <p>Les activités parascolaires développent non seulement les talents individuels mais aussi l'esprit d'équipe et la confiance en soi. Découvrez comment notre programme enrichit la vie de nos élèves.</p>
              <a href="#" className="btn-primary">Lire la suite</a>
            </div>
          </article>

          <article className="blog-post">
            <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300&q=80" alt="Technologie en classe" className="blog-image" />
            <div className="blog-content">
              <h2>L'innovation technologique dans l'éducation</h2>
              <p className="blog-meta">Publié le 5 août 2026 par Équipe IT</p>
              <p>Comment l'École Excellence intègre les nouvelles technologies pour améliorer l'apprentissage. Tablettes, laboratoires informatiques et apprentissage en ligne : l'avenir est déjà là.</p>
              <a href="#" className="btn-primary">Lire la suite</a>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Blog;