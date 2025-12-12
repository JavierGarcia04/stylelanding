import './Features.css'

const features = [
  {
    icon: '🎨',
    title: 'Análisis de Estilo con IA',
    description: 'Sube una foto de tu outfit y recibe recomendaciones personalizadas de moda, colores y combinaciones usando inteligencia artificial avanzada.',
    gradient: 'linear-gradient(135deg, #FF6B9D 0%, #FF8E53 100%)',
  },
  {
    icon: '👗',
    title: 'Prueba Virtual de Ropa',
    description: 'Visualiza cómo te quedaría cualquier prenda antes de comprarla. Experimenta con tu guardarropa o descubre nuevos estilos sugeridos por IA.',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  {
    icon: '✂️',
    title: 'Cortes de Pelo Virtuales',
    description: 'Analiza tu forma de rostro y descubre qué cortes te favorecen más. Experimenta con diferentes estilos antes de ir al salón.',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  },
  {
    icon: '📊',
    title: 'Comparaciones Antes/Después',
    description: 'Compara tus looks en modo lado a lado o superpuesto. Guarda tus transformaciones favoritas y comparte tu progreso de estilo.',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  },
  {
    icon: '💾',
    title: 'Biblioteca Personal',
    description: 'Guarda todos tus looks favoritos organizados por categorías. Accede rápido a tus combinaciones guardadas en cualquier momento.',
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  },
  {
    icon: '🎯',
    title: 'Recomendaciones Personalizadas',
    description: 'La IA aprende de tus preferencias para ofrecerte sugerencias cada vez más acertadas según tu estilo único y ocasión.',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  },
]

function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <span className="section-badge-icon">⚡</span>
            <span>Funcionalidades</span>
          </div>
          <h2 className="section-title">
            Todo lo que necesitas para
            <br />
            <span className="highlight">transformar tu estilo</span>
          </h2>
          <p className="section-subtitle">
            Herramientas potenciadas por inteligencia artificial diseñadas para
            ayudarte a descubrir y perfeccionar tu estilo personal.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              className="feature-card" 
              key={index}
              style={{ '--delay': `${index * 0.1}s` }}
            >
              <div 
                className="feature-icon"
                style={{ background: feature.gradient }}
              >
                <span>{feature.icon}</span>
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <div className="feature-link">
                <span>Saber más</span>
                <span className="feature-arrow">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features

