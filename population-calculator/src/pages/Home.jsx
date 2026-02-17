import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-image">
          <div className="globe-animation">🌍</div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to Population Insights
          </h1>
          <p className="hero-subtitle">
            Discover comprehensive population data across countries, states, and districts worldwide
          </p>
          <div className="hero-buttons">
            <Link to="/calculator" className="btn-primary">
              Start Exploring
            </Link>
            <Link to="/about" className="btn-secondary">
              Learn More
            </Link>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Home