import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ParticleCanvas from './components/ParticleCanvas';
import ChatWidget from './components/ChatWidget';
import LoadingScreen from './components/LoadingScreen';
import './index.css';
import './loader.css';

const SERVICES = [
  { icon: 'fa-user-secret', title: 'Ciberseguridad', desc: 'Auditorías, pentesting y aseguramiento de infraestructura crítica.' },
  { icon: 'fa-fingerprint', title: 'Cómputo Forense', desc: 'Análisis de evidencia digital, cadena de custodia e informes técnicos.' },
  { icon: 'fa-magnifying-glass-location', title: 'OSINT', desc: 'Inteligencia de fuentes abiertas e investigaciones digitales.' },
  { icon: 'fa-database', title: 'Recuperación', desc: 'Restauración de datos y respuesta inmediata ante incidentes.' },
];

export default function App() {
  const [logoError, setLogoError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const tlRef = useRef(null);
  const floatRef = useRef(null);

  const handleLoadComplete = () => setIsLoading(false);

  useEffect(() => {
    if (isLoading) return; // Wait for loader to finish

    // Set initial hidden states
    gsap.set(
      ['#logo-wrapper', '#main-title span', '#subtitle', '#status-badge',
        '.status-text', '.cyber-card', '#contact-section'],
      { opacity: 0 }
    );
    gsap.set('#logo-wrapper', { y: -60, scale: 0.4 });
    gsap.set('#main-title span', { y: 40 });
    gsap.set('#subtitle', { x: -25 });
    gsap.set('#status-badge', { scale: 0 });
    gsap.set('.status-text', { y: 18 });
    gsap.set('.cyber-card', { y: 45 });
    gsap.set('#contact-section', { y: 35 });

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tlRef.current = tl;

    // Logo
    tl.to('#logo-wrapper', { opacity: 1, y: 0, scale: 1, duration: 1.3, ease: 'elastic.out(1, 0.5)' });

    // Floating loop (independent)
    floatRef.current = gsap.to('#logo-wrapper', {
      y: -14, duration: 2.2, repeat: -1, yoyo: true, ease: 'power1.inOut', delay: 1.4,
    });

    // Title chain
    tl.to('#main-title span', { opacity: 1, y: 0, duration: 0.85, stagger: 0.14 }, '-=0.9');
    tl.to('#subtitle', { opacity: 1, x: 0, duration: 0.7 }, '-=0.7');
    tl.to('#status-badge', { opacity: 1, scale: 1, duration: 0.55, ease: 'back.out(2)' }, '-=0.55');
    tl.to('.status-text', { opacity: 1, y: 0, duration: 0.65, stagger: 0.14 }, '-=0.4');
    tl.to('.cyber-card', { opacity: 1, y: 0, duration: 0.65, stagger: 0.1 }, '-=0.4');
    tl.to('#contact-section', { opacity: 1, y: 0, duration: 0.75 }, '-=0.3');
    tl.to('#floating-toggle-btn', { opacity: 1, duration: 0.6, ease: 'back.out(1.7)' }, '-=0.4');
    tl.to('footer', { opacity: 1, duration: 0.6 }, '-=0.3');

    // Card hover
    document.querySelectorAll('.cyber-card').forEach((card) => {
      const icon = card.querySelector('.card-icon');
      card.addEventListener('mouseenter', () => {
        gsap.to(card, { y: -10, borderColor: 'rgba(6,182,212,0.8)', boxShadow: '0 0 25px rgba(6,182,212,0.3)', duration: 0.3 });
        if (icon) gsap.to(icon, { scale: 1.2, color: '#06b6d4', duration: 0.3 });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { y: 0, borderColor: 'rgba(6,182,212,0.2)', boxShadow: 'none', duration: 0.3 });
        if (icon) gsap.to(icon, { scale: 1, duration: 0.3 });
      });
    });

    return () => {
      tl.kill();
      if (floatRef.current) floatRef.current.kill();
    };
  }, [isLoading]);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={handleLoadComplete} />}

      <div className="app-wrapper">
        <ParticleCanvas />
        <div className="scanlines" />
        <div className="bg-gradient-overlay" />

        <main>
          {/* ── Brand ── */}
          <div className="brand-header">
            <div id="logo-wrapper" className="logo-wrapper">
              {!logoError ? (
                <img
                  src="https://res.cloudinary.com/di1yh1u6f/image/upload/v1771262908/logotiopo_blanco_slogantransparente_aixkli.png"
                  alt="CYBERFOR SYSTEMS Logo"
                  className="logo-img"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <div className="logo-fallback">
                  <i className="fa-solid fa-shield-halved"></i>
                  <span>CYBERFOR SYSTEMS</span>
                </div>
              )}
            </div>

            <h1 id="main-title" className="main-title">
              <span>CYBERFOR </span>
              <span className="accent">SYSTEMS</span>
              <span>, S.A.</span>
            </h1>
            <p id="subtitle" className="subtitle">
              Seguridad Digital | Forense | Inteligencia
            </p>
          </div>

          {/* ── Status ── */}
          <div className="status-container">
            <div id="status-badge">
              <i className="fa-solid fa-person-digging" style={{ marginRight: '0.5rem' }}></i>
              SITIO EN CONSTRUCCIÓN
            </div>
            <h2 className="status-text status-title">
              Estamos fortaleciendo nuestra <strong>arquitectura digital</strong>.
            </h2>
            <p className="status-text status-desc">
              Especialistas en ciberseguridad, análisis forense digital y OSINT.
              Estamos preparando una nueva plataforma para brindarle soluciones
              integrales en protección de activos y respuesta a incidentes.
            </p>
          </div>

          {/* ── Services ── */}
          <div className="services-grid">
            {SERVICES.map((s) => (
              <div className="cyber-card" key={s.title}>
                <i className={`fa-solid ${s.icon} card-icon`}></i>
                <h3 className="card-title">{s.title}</h3>
                <p className="card-desc">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* ── Contact ── */}
          <div id="contact-section" className="contact-section">
            <h3>Contáctanos ahora</h3>
            <div className="contact-links">
              <a href="mailto:contacto@cyberforsys.gt" className="contact-link">
                <div className="contact-link-icon">
                  <i className="fa-regular fa-envelope"></i>
                </div>
                <span>contacto@cyberforsys.gt</span>
              </a>
              <div className="divider" />
              <a href="tel:+50244250242" className="contact-link">
                <div className="contact-link-icon">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <span>+502 4425-0242</span>
              </a>
            </div>
            <p className="contact-hint">O utiliza el chat en la esquina inferior.</p>
          </div>
        </main>

        <ChatWidget />

        <footer>
          <p>&copy; 2026 CYBERFOR SYSTEMS, S.A. Todos los derechos reservados.</p>
        </footer>
      </div>
    </>
  );
}
