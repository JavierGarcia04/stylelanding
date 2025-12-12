import './HowItWorks.css'

const steps = [
  {
    number: '01',
    title: 'Descarga la App',
    description: 'Descarga StyleMatch gratis desde App Store o Google Play. Crea tu cuenta en segundos.',
    icon: '📱',
  },
  {
    number: '02',
    title: 'Sube tu Foto',
    description: 'Toma una foto de tu outfit actual o sube una imagen desde tu galería.',
    icon: '📸',
  },
  {
    number: '03',
    title: 'Recibe Análisis IA',
    description: 'Nuestra IA analiza tu estilo y te ofrece recomendaciones personalizadas al instante.',
    icon: '🤖',
  },
  {
    number: '04',
    title: 'Experimenta y Guarda',
    description: 'Prueba nuevos looks, compara opciones y guarda tus favoritos en tu biblioteca personal.',
    icon: '✨',
  },
]

function HowItWorks() {
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <span className="section-badge-icon">🚀</span>
            <span>Cómo Funciona</span>
          </div>
          <h2 className="section-title">
            Transforma tu estilo en
            <br />
            <span className="highlight">4 simples pasos</span>
          </h2>
          <p className="section-subtitle">
            Descubre lo fácil que es mejorar tu imagen personal con la ayuda de
            inteligencia artificial.
          </p>
        </div>

        <div className="steps-container">
          <div className="steps-line"></div>
          <div className="steps-grid">
            {steps.map((step, index) => (
              <div 
                className="step-card" 
                key={index}
                style={{ '--delay': `${index * 0.15}s` }}
              >
                <div className="step-number-wrapper">
                  <span className="step-number">{step.number}</span>
                </div>
                <div className="step-icon">{step.icon}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="how-cta">
          <a href="#download" className="btn btn-primary btn-large">
            <span>Comenzar Ahora</span>
            <span className="btn-icon">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks

