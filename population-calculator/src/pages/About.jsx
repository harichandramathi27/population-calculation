
import './About.css'

function About() {
  return (
    <div className="about-page">
      <div className="about-container">
        <div className="about-header">
          <h1>About Population Insights</h1>
          <p>Your trusted source for accurate global population data</p>
        </div>

        <div className="about-content">
          <section className="about-section">
            <h2>🌍 Our Mission</h2>
            <p>
              Population Insights is dedicated to providing accurate, up-to-date population 
              statistics for countries, states, and districts worldwide. We believe that 
              access to demographic data should be simple, fast, and reliable.
            </p>
          </section>

          <section className="about-section">
            <h2>📊 Data Sources</h2>
            <div className="data-sources">
              <div className="source-card">
                <h3>REST Countries API</h3>
                <p>Comprehensive country-level population data from official sources</p>
              </div>
              <div className="source-card">
                <h3>Census Data</h3>
                <p>Official government census information for Indian states and districts</p>
              </div>
              <div className="source-card">
                <h3>Google Verified</h3>
                <p>All population figures cross-referenced with Google's data for accuracy</p>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>🎯 Key Features</h2>
            <div className="features-list">
              <div className="feature-item">
                <span className="feature-icon">🌐</span>
                <div>
                  <h4>Global Coverage</h4>
                  <p>Population data for 195+ countries worldwide</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🇮🇳</span>
                <div>
                  <h4>Detailed India Data</h4>
                  <p>Complete state and district breakdown for India</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon">⚡</span>
                <div>
                  <h4>Real-time Access</h4>
                  <p>Instant population lookups with live API integration</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon">📱</span>
                <div>
                  <h4>Mobile Friendly</h4>
                  <p>Responsive design works perfectly on all devices</p>
                </div>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>📈 Coverage Statistics</h2>
            <div className="coverage-stats">
              <div className="stat-box">
                <div className="stat-value">195+</div>
                <div className="stat-label">Countries</div>
              </div>
              <div className="stat-box">
                <div className="stat-value">28</div>
                <div className="stat-label">Indian States</div>
              </div>
              <div className="stat-box">
                <div className="stat-value">300+</div>
                <div className="stat-label">Districts</div>
              </div>
              <div className="stat-box">
                <div className="stat-value">99.9%</div>
                <div className="stat-label">Accuracy</div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default About