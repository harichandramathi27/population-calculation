import './Statistics.css'

function Statistics() {
  const topCountries = [
    { name: 'China', population: 1439323776, flag: '🇨🇳' },
    { name: 'India', population: 1380004385, flag: '🇮🇳' },
    { name: 'United States', population: 331002651, flag: '🇺🇸' },
    { name: 'Indonesia', population: 273523615, flag: '🇮🇩' },
    { name: 'Pakistan', population: 220892340, flag: '🇵🇰' },
    { name: 'Brazil', population: 212559417, flag: '🇧🇷' },
    { name: 'Nigeria', population: 206139589, flag: '🇳🇬' },
    { name: 'Bangladesh', population: 164689383, flag: '🇧🇩' },
    { name: 'Russia', population: 145934462, flag: '🇷🇺' },
    { name: 'Mexico', population: 128932753, flag: '🇲🇽' }
  ]

  const topIndianStates = [
    { name: 'Uttar Pradesh', population: 199812341 },
    { name: 'Maharashtra', population: 112374333 },
    { name: 'Bihar', population: 104099452 },
    { name: 'West Bengal', population: 91276115 },
    { name: 'Madhya Pradesh', population: 72626809 },
    { name: 'Tamil Nadu', population: 72147030 },
    { name: 'Rajasthan', population: 68548437 },
    { name: 'Karnataka', population: 61095297 },
    { name: 'Gujarat', population: 60439692 },
    { name: 'Andhra Pradesh', population: 49386799 }
  ]

  const formatNumber = (num) => {
    return num.toLocaleString()
  }

  return (
    <div className="statistics-page">
      <div className="statistics-container">
        <div className="statistics-header">
          <h1>Global Population Statistics</h1>
          <p>Explore demographic insights and population trends worldwide</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card global-stats">
            <h2>🌍 Global Overview</h2>
            <div className="global-numbers">
              <div className="global-stat">
                <span className="number">8.0B+</span>
                <span className="label">World Population</span>
              </div>
              <div className="global-stat">
                <span className="number">195</span>
                <span className="label">Countries</span>
              </div>
              <div className="global-stat">
                <span className="number">1.05%</span>
                <span className="label">Annual Growth</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <h2>🏆 Top 10 Most Populous Countries</h2>
            <div className="ranking-list">
              {topCountries.map((country, index) => (
                <div key={index} className="ranking-item">
                  <span className="rank">#{index + 1}</span>
                  <span className="flag">{country.flag}</span>
                  <span className="country-name">{country.name}</span>
                  <span className="population">{formatNumber(country.population)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="stat-card">
            <h2>🇮🇳 Top 10 Indian States by Population</h2>
            <div className="ranking-list">
              {topIndianStates.map((state, index) => (
                <div key={index} className="ranking-item">
                  <span className="rank">#{index + 1}</span>
                  <span className="state-name">{state.name}</span>
                  <span className="population">{formatNumber(state.population)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="stat-card insights">
            <h2>📈 Key Insights</h2>
            <div className="insights-list">
              <div className="insight-item">
                <span className="insight-icon">🌏</span>
                <div className="insight-content">
                  <h4>Asia Dominance</h4>
                  <p>Asia contains 60% of the world's population with China and India leading</p>
                </div>
              </div>
              <div className="insight-item">
                <span className="insight-icon">📊</span>
                <div className="insight-content">
                  <h4>Growth Trends</h4>
                  <p>Global population growth rate has been declining since the 1960s</p>
                </div>
              </div>
              <div className="insight-item">
                <span className="insight-icon">🏙️</span>
                <div className="insight-content">
                  <h4>Urbanization</h4>
                  <p>Over 55% of the world's population now lives in urban areas</p>
                </div>
              </div>
              <div className="insight-item">
                <span className="insight-icon">👥</span>
                <div className="insight-content">
                  <h4>Demographic Shift</h4>
                  <p>Many developed countries face aging populations and declining birth rates</p>
                </div>
              </div>
            </div>
          </div>

          <div className="stat-card fun-facts">
            <h2>🎯 Fun Facts</h2>
            <div className="facts-list">
              <div className="fact-item">
                <span className="fact-number">1</span>
                <p>Every second, approximately 4.3 people are born worldwide</p>
              </div>
              <div className="fact-item">
                <span className="fact-number">2</span>
                <p>Monaco has the highest population density with 26,337 people per km²</p>
              </div>
              <div className="fact-item">
                <span className="fact-number">3</span>
                <p>Vatican City is the least populous country with around 800 residents</p>
              </div>
              <div className="fact-item">
                <span className="fact-number">4</span>
                <p>India is projected to surpass China as the most populous country by 2027</p>
              </div>
            </div>
          </div>

          <div className="stat-card data-sources">
            <h2>📚 Data Sources</h2>
            <div className="sources-info">
              <p>Our statistics are compiled from:</p>
              <ul>
                <li>United Nations Population Division</li>
                <li>World Bank Open Data</li>
                <li>National Census Bureaus</li>
                <li>REST Countries API</li>
                <li>Official Government Statistics</li>
              </ul>
              <p className="update-info">Last updated: January 2026</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Statistics