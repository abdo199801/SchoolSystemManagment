import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import About from './components/About';
import Academics from './components/Academics';
import Admissions from './components/Admissions';
import Contact from './components/Contact';
import Blog from './components/Blog';
import AdminDashboard from './components/AdminDashboard';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="site-header">
          <div className="container header-inner">
            <Link className="logo" to="/">École<span>Excellence</span></Link>
            <nav className="nav-menu">
              <Link to="/">Accueil</Link>
              <Link to="/about">À propos</Link>
              <Link to="/academics">Académique</Link>
              <Link to="/admissions">Admissions</Link>
              <Link to="/blog">Blog</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/admin" style={{ fontWeight: '700', color: '#d90429' }}>Admin</Link>
            </nav>
            <Link className="btn-outline" to="/admissions">S'inscrire</Link>
          </div>
        </header>

        <main style={{ backgroundColor: '#f4f8ff', color: '#0f2a47', minHeight: 'calc(100vh - 200px)' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>

        <footer className="site-footer">
          <div className="container footer-grid">
            <div>
              <h3>Contactez-nous</h3>
              <p>123 Avenue de la Connaissance, Ville</p>
              <p>Tél : +212 600 000 001</p>
              <p>Email : contact@ecoleexcellence.ma</p>
              <p style={{marginTop: '1rem', fontWeight: 600}}>Contact WhatsApp :</p>
              <a href="https://wa.me/212600000001" target="_blank" rel="noopener noreferrer" style={{color: '#25d366', fontWeight: '700'}}>+212 600 000 001</a>
            </div>
            <div>
              <h3>Réseaux sociaux</h3>
              <div className="social-icons">
                <a href="#" aria-label="Facebook">FB</a>
                <a href="#" aria-label="Instagram">IG</a>
                <a href="#" aria-label="Twitter">TW</a>
                <a href="https://wa.me/212600000001" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">WA</a>
              </div>
            </div>
            <div>
              <h3>Envoyez-nous un message</h3>
              <form action="mailto:contact@ecoleexcellence.ma" method="post" enctype="text/plain" className="contact-form">
                <input type="text" name="name" placeholder="Votre nom" required />
                <input type="email" name="email" placeholder="Votre email" required />
                <textarea name="message" placeholder="Votre message" required></textarea>
                <button type="submit" className="btn-primary">Envoyer</button>
              </form>
            </div>
          </div>
          <p className="copyright">© 2026 École Excellence. Tous droits réservés.</p>
        </footer>

        <a href="https://wa.me/212600000001" target="_blank" rel="noopener noreferrer" className="whatsapp-float" aria-label="Contact WhatsApp">
          <span>💬</span>
        </a>
      </div>
    </Router>
  );
}

export default App;