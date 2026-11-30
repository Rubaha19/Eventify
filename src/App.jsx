
import './App.css'

const events = [
  {
    date: '18',
    month: 'JUL',
    title: 'Midnight in Motion',
    location: 'Riverside Arena, Los Angeles',
    type: 'Music',
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=85',
    price: '$45'
  },
  {
    date: '24',
    month: 'JUL',
    title: 'The Future Forum',
    location: 'The Glasshouse, New York',
    type: 'Conference',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=85',
    price: '$60'
  },
  {
    date: '02',
    month: 'AUG',
    title: 'After Hours Social',
    location: 'NOVA Rooftop, Miami',
    type: 'Social',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85',
    price: '$35'
  }
]

function App() {
  return (
    <div className="site-shell">

      {/* NAVBAR */}
      <header className="header">
        <a className="brand" href="#top">
          EVENTI<span>FY.</span>
        </a>

        <nav className="nav-links">
          <a href="#top">Home</a>
          <a href="#events">Explore Events</a>
          <a href="#about">About Us</a>
          <a href="#footer">Contact</a>
        </nav>

        <div className="nav-actions">
          <a href="#events" className="login-link">Sign In</a>
          <a href="#events" className="header-button">
            Get Tickets ↗
          </a>
        </div>
      </header>

      <main id="top">

        {/* HERO SECTION */}
        <section className="hero">
          <div className="hero-content">
            <div className="hero-tag">
              <span className="live-dot"></span>
              DISCOVER WHAT'S HAPPENING
            </div>

            <h1>
              Moments that
              <br />
              <span>move you.</span>
            </h1>

            <p className="hero-description">
              Discover extraordinary events, connect with amazing
              people, and create memories that last forever.
            </p>

            <div className="hero-buttons">
              <a href="#events" className="primary-button">
                Explore Events <span>↗</span>
              </a>

              <a href="#about" className="secondary-button">
                Discover More
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>250+</strong>
                <span>Events hosted</span>
              </div>
              <div>
                <strong>15K+</strong>
                <span>Happy attendees</span>
              </div>
              <div>
                <strong>30+</strong>
                <span>Global cities</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=90"
              alt="Live music concert"
            />

            <div className="image-overlay"></div>

            <div className="floating-card">
              <span className="floating-label">FEATURED EVENT</span>
              <h3>Midnight in Motion</h3>
              <p>📍 Riverside Arena</p>
              <div className="floating-bottom">
                <span>18 July · 8:00 PM</span>
                <a href="#events">↗</a>
              </div>
            </div>

            <div className="hero-number">01 / 03</div>
          </div>
        </section>

        {/* CATEGORY SECTION */}
        <section className="category-section">
          <div className="category-heading">
            <span>FIND YOUR EXPERIENCE</span>
            <h2>Explore by category</h2>
          </div>

          <div className="category-list">
            <a href="#events">♫ Music</a>
            <a href="#events">✦ Culture</a>
            <a href="#events">▣ Business</a>
            <a href="#events">☼ Wellness</a>
            <a href="#events">✧ Nightlife</a>
          </div>
        </section>

        {/* EVENTS SECTION */}
        <section className="events-section" id="events">

          <div className="section-heading">
            <div>
              <span className="section-label">DON'T MISS OUT</span>
              <h2>Upcoming <span>Events.</span></h2>
              <p>Handpicked experiences worth showing up for.</p>
            </div>

            <a href="#events" className="view-link">
              View All Events ↗
            </a>
          </div>

          <div className="event-grid">
            {events.map((event) => (
              <article className="event-card" key={event.title}>

                <div className="event-image-wrap">
                  <img src={event.image} alt={event.title} />

                  <span className="event-type">{event.type}</span>

                  <span className="event-price">
                    From {event.price}
                  </span>
                </div>

                <div className="event-details">

                  <div className="event-date">
                    <strong>{event.date}</strong>
                    <span>{event.month}</span>
                  </div>

                  <div className="event-info">
                    <h3>{event.title}</h3>
                    <p>📍 {event.location}</p>
                  </div>

                  <a href="#footer" className="card-arrow">
                    ↗
                  </a>

                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="about-section" id="about">

          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=85"
              alt="Beautiful event celebration"
            />
          </div>

          <div className="about-content">
            <span className="section-label">WHO WE ARE</span>

            <h2>
              More than events.
              <br />
              <span>It's an experience.</span>
            </h2>

            <p>
              At Eventify, we believe every gathering has the power
              to inspire, connect and create unforgettable memories.
              From exclusive celebrations to inspiring conferences,
              we bring people and experiences together.
            </p>

            <a href="#footer" className="primary-button">
              Learn More ↗
            </a>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="cta-section">
          <span>LET'S CREATE SOMETHING AMAZING</span>
          <h2>Your next great experience starts here.</h2>
          <a href="#events" className="cta-button">
            Find Your Next Event ↗
          </a>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer" id="footer">

        <div className="footer-main">
          <div className="footer-brand-area">
            <a className="brand footer-brand" href="#top">
              EVENTI<span>FY.</span>
            </a>

            <p>
              Bringing people together through
              extraordinary experiences.
            </p>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <a href="#events">All Events</a>
            <a href="#events">Music</a>
            <a href="#events">Business</a>
            <a href="#events">Social</a>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <a href="#about">About Us</a>
            <a href="#about">Our Story</a>
            <a href="#footer">Contact</a>
          </div>

          <div className="footer-column">
            <h4>Follow Us</h4>
            <a href="#footer">Instagram ↗</a>
            <a href="#footer">Facebook ↗</a>
            <a href="#footer">LinkedIn ↗</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Eventify. All rights reserved.</p>
          <p>Made for unforgettable moments.</p>
        </div>

      </footer>

    </div>
  )
}

export default App
