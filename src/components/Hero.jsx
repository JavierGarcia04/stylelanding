import { useEffect, useRef } from 'react'
import './Hero.css'

function Hero() {
  const phoneRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!phoneRef.current) return
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      const x = (clientX / innerWidth - 0.5) * 20
      const y = (clientY / innerHeight - 0.5) * 20
      phoneRef.current.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg)`
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-pulse"></span>
            <span>✨ Nueva versión disponible</span>
          </div>
          
          <h1 className="hero-title">
            Descubre tu
            <span className="hero-title-highlight"> mejor estilo</span>
            <br />con inteligencia artificial
          </h1>
          
          <p className="hero-subtitle">
            StyleMatch es tu asistente de moda personal impulsado por IA. 
            Analiza tu estilo, prueba ropa virtualmente y recibe recomendaciones 
            personalizadas para cada ocasión.
          </p>

          <div className="hero-cta">
            <a href="#download" className="btn btn-primary btn-large">
              <span>Descargar Gratis</span>
              <span className="btn-icon">→</span>
            </a>
            <a href="#how-it-works" className="btn btn-secondary btn-large">
              <span className="btn-icon">▶</span>
              <span>Ver cómo funciona</span>
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-number">50K+</span>
              <span className="hero-stat-label">Usuarios activos</span>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <span className="hero-stat-number">4.9</span>
              <span className="hero-stat-label">Calificación</span>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <span className="hero-stat-number">1M+</span>
              <span className="hero-stat-label">Looks creados</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-phone-wrapper" ref={phoneRef}>
            <div className="hero-phone">
              <div className="hero-phone-notch"></div>
              <div className="hero-phone-screen">
                <div className="phone-app">
                  <div className="phone-header">
                    <div className="phone-avatar">
                      <img src="/logo.png" alt="StyleMatch" className="phone-logo" />
                    </div>
                    <div className="phone-greeting">
                      <span className="phone-hello">¡Hola, María!</span>
                      <span className="phone-tagline">¿Qué estilo descubrimos hoy?</span>
                    </div>
                    <div className="phone-notification">🔔</div>
                  </div>
                  
                  <div className="phone-feature-cards">
                    <div className="phone-card phone-card-main">
                      <div className="phone-card-icon">🎨</div>
                      <div className="phone-card-content">
                        <span className="phone-card-title">Analizar Estilo</span>
                        <span className="phone-card-desc">IA personalizada</span>
                      </div>
                      <span className="phone-card-arrow">→</span>
                    </div>
                    <div className="phone-card phone-card-secondary">
                      <div className="phone-card-icon">👗</div>
                      <div className="phone-card-content">
                        <span className="phone-card-title">Probar Ropa</span>
                        <span className="phone-card-desc">Virtual try-on</span>
                      </div>
                      <span className="phone-card-arrow">→</span>
                    </div>
                    <div className="phone-card phone-card-secondary">
                      <div className="phone-card-icon">✂️</div>
                      <div className="phone-card-content">
                        <span className="phone-card-title">Cortes de Pelo</span>
                        <span className="phone-card-desc">Experimenta</span>
                      </div>
                      <span className="phone-card-arrow">→</span>
                    </div>
                  </div>

                  <div className="phone-bottom-nav">
                    <div className="phone-nav-item active">
                      <span>🏠</span>
                    </div>
                    <div className="phone-nav-item">
                      <span>👗</span>
                    </div>
                    <div className="phone-nav-item">
                      <span>💾</span>
                    </div>
                    <div className="phone-nav-item">
                      <span>👤</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="hero-float hero-float-1">
              <span>✨</span>
              <span>IA Avanzada</span>
            </div>
            <div className="hero-float hero-float-2">
              <span>💯</span>
              <span>Match perfecto</span>
            </div>
            <div className="hero-float hero-float-3">
              <span>🎯</span>
              <span>Personalizado</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="hero-scroll-indicator">
        <span>Desliza para explorar</span>
        <div className="scroll-arrow">↓</div>
      </div>
    </section>
  )
}

export default Hero

