import './Download.css'

function Download() {
  return (
    <section className="download" id="download">
      <div className="container">
        <div className="download-wrapper">
          <div className="download-glow"></div>
          
          <div className="download-content">
            <div className="download-logo">
              <img src="/logo.png" alt="StyleMatch" className="download-logo-img" />
            </div>
            
            <div className="section-badge">
              <span className="section-badge-icon">📲</span>
              <span>Descarga Gratis</span>
            </div>
            
            <h2 className="section-title">
              Empieza a transformar
              <br />
              <span className="highlight">tu estilo hoy</span>
            </h2>
            
            <p className="section-subtitle">
              Descarga StyleMatch gratis y únete a más de 50,000 usuarios que ya
              están descubriendo su mejor versión con inteligencia artificial.
            </p>

            <div className="download-buttons">
              <a href="#" className="store-button">
                <div className="store-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                  </svg>
                </div>
                <div className="store-text">
                  <span className="store-label">Descargar en</span>
                  <span className="store-name">App Store</span>
                </div>
              </a>
              
              <a href="#" className="store-button">
                <div className="store-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                  </svg>
                </div>
                <div className="store-text">
                  <span className="store-label">Disponible en</span>
                  <span className="store-name">Google Play</span>
                </div>
              </a>
            </div>

            <div className="download-features">
              <div className="download-feature">
                <span className="download-feature-icon">✓</span>
                <span>100% Gratis</span>
              </div>
              <div className="download-feature">
                <span className="download-feature-icon">✓</span>
                <span>Sin anuncios</span>
              </div>
              <div className="download-feature">
                <span className="download-feature-icon">✓</span>
                <span>Privacidad garantizada</span>
              </div>
            </div>
          </div>

          <div className="download-visual">
            <div className="download-phones">
              <div className="download-phone download-phone-back">
                <div className="phone-screen-preview">
                  <div className="preview-card">
                    <span className="preview-icon">👗</span>
                    <span className="preview-text">Outfit Guardado</span>
                  </div>
                  <div className="preview-card">
                    <span className="preview-icon">✂️</span>
                    <span className="preview-text">Corte Sugerido</span>
                  </div>
                </div>
              </div>
              <div className="download-phone download-phone-front">
                <div className="phone-screen-preview phone-screen-main">
                  <div className="preview-analysis">
                    <div className="preview-header">
                      <span>Análisis Completo</span>
                      <span className="preview-badge">IA</span>
                    </div>
                    <div className="preview-score">
                      <div className="score-circle">
                        <span>95</span>
                      </div>
                      <span className="score-label">Match Score</span>
                    </div>
                    <div className="preview-tags">
                      <span className="preview-tag">Elegante</span>
                      <span className="preview-tag">Moderno</span>
                      <span className="preview-tag">Versátil</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="download-float download-float-1">
              <span>🎯</span>
              <span>+50K Usuarios</span>
            </div>
            <div className="download-float download-float-2">
              <span>⭐</span>
              <span>4.9 Rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Download

