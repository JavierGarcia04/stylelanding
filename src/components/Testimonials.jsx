import './Testimonials.css'

const testimonials = [
  {
    name: 'María García',
    role: 'Diseñadora Gráfica',
    avatar: '👩‍🎨',
    rating: 5,
    text: 'StyleMatch ha transformado por completo cómo elijo mi ropa cada mañana. Las recomendaciones de IA son increíblemente precisas y me han ayudado a descubrir combinaciones que nunca hubiera imaginado.',
  },
  {
    name: 'Carlos Rodríguez',
    role: 'Emprendedor',
    avatar: '👨‍💼',
    rating: 5,
    text: 'Como profesional, mi imagen es importante. Esta app me ahorra tiempo y me da la confianza de saber que siempre estoy bien vestido para cualquier reunión o evento.',
  },
  {
    name: 'Ana Martínez',
    role: 'Estudiante de Moda',
    avatar: '👩‍🎓',
    rating: 5,
    text: 'Incluso estudiando moda, StyleMatch me sorprende con sugerencias creativas. La función de cortes de pelo virtual es mi favorita, ¡me ayudó a elegir mi nuevo look!',
  },
  {
    name: 'Luis Fernández',
    role: 'Ingeniero',
    avatar: '👨‍💻',
    rating: 5,
    text: 'Nunca fui bueno eligiendo ropa, pero con StyleMatch todo cambió. Ahora recibo cumplidos constantemente. La app es súper fácil de usar y las recomendaciones son perfectas.',
  },
  {
    name: 'Sofia López',
    role: 'Influencer',
    avatar: '👩‍🦰',
    rating: 5,
    text: 'Uso StyleMatch para planificar mis outfits de contenido. La biblioteca de looks guardados es increíble para organizar mi guardarropa y encontrar inspiración rápidamente.',
  },
  {
    name: 'Diego Morales',
    role: 'Chef',
    avatar: '👨‍🍳',
    rating: 5,
    text: 'Fuera de la cocina también quiero verme bien. StyleMatch me da ese toque de estilo que necesitaba sin tener que pasar horas pensando qué ponerme. ¡Totalmente recomendado!',
  },
]

function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <span className="section-badge-icon">💬</span>
            <span>Testimonios</span>
          </div>
          <h2 className="section-title">
            Lo que dicen nuestros
            <br />
            <span className="highlight">usuarios felices</span>
          </h2>
          <p className="section-subtitle">
            Miles de personas ya están transformando su estilo con StyleMatch.
            Descubre sus experiencias.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div 
              className="testimonial-card" 
              key={index}
              style={{ '--delay': `${index * 0.1}s` }}
            >
              <div className="testimonial-header">
                <div className="testimonial-avatar">
                  <span>{testimonial.avatar}</span>
                </div>
                <div className="testimonial-info">
                  <span className="testimonial-name">{testimonial.name}</span>
                  <span className="testimonial-role">{testimonial.role}</span>
                </div>
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="star">⭐</span>
                  ))}
                </div>
              </div>
              <p className="testimonial-text">{testimonial.text}</p>
              <div className="testimonial-quote">"</div>
            </div>
          ))}
        </div>

        <div className="testimonials-cta">
          <div className="testimonials-stat">
            <span className="testimonials-stat-number">4.9</span>
            <div className="testimonials-stat-stars">
              ⭐⭐⭐⭐⭐
            </div>
            <span className="testimonials-stat-label">Calificación promedio en tiendas de apps</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

