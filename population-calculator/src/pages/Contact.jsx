import { useState } from 'react'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission delay
    setTimeout(() => {
      setIsSubmitted(true)
      setIsSubmitting(false)
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      })
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false)
      }, 5000)
    }, 1000)
  }

  return (
    <div className="contact-page">
      <div className="contact-container">
        <div className="contact-header">
          <h1>Contact Us</h1>
          <p>Get in touch with the Population Insights team</p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📧</div>
              <h3>Email Us</h3>
              <p>info@populationinsights.com</p>
              <p>support@populationinsights.com</p>
            </div>

            <div className="info-card">
              <div className="info-icon">🌐</div>
              <h3>Website</h3>
              <p>www.populationinsights.com</p>
              <p>Built with React & Vite</p>
            </div>

            <div className="info-card">
              <div className="info-icon">📊</div>
              <h3>Data Inquiries</h3>
              <p>For data accuracy questions</p>
              <p>or API integration support</p>
            </div>

            <div className="info-card">
              <div className="info-icon">🚀</div>
              <h3>Feature Requests</h3>
              <p>Suggest new features</p>
              <p>or improvements</p>
            </div>
          </div>

          <div className="contact-form-section">
            <div className="form-card">
              <h2>Send us a Message</h2>
              
              {/* Success Message */}
              {isSubmitted && (
                <div className="success-message">
                  <div className="success-icon">✅</div>
                  <div className="success-content">
                    <h4>Message Sent Successfully!</h4>
                    <p>Thank you for contacting us. We'll get back to you soon.</p>
                  </div>
                </div>
              )}

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required 
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    required 
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <select 
                    id="subject" 
                    name="subject" 
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="data-inquiry">Data Inquiry</option>
                    <option value="feature-request">Feature Request</option>
                    <option value="bug-report">Bug Report</option>
                    <option value="general">General Question</option>
                    <option value="partnership">Partnership</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help you..."
                    required
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className={`submit-btn ${isSubmitted ? 'success' : ''}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : isSubmitted ? 'Message Sent!' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>How accurate is the population data?</h4>
              <p>Our data comes from official sources including REST Countries API, government census data, and is cross-verified with Google's population statistics for maximum accuracy.</p>
            </div>
            <div className="faq-item">
              <h4>How often is the data updated?</h4>
              <p>Country-level data is updated in real-time through our API connections. State and district data is updated annually based on official census releases.</p>
            </div>
            <div className="faq-item">
              <h4>Can I use this data for research?</h4>
              <p>Yes! Our data is suitable for academic research, business analysis, and educational purposes. Please cite Population Insights as your source.</p>
            </div>
            <div className="faq-item">
              <h4>Do you have an API for developers?</h4>
              <p>Currently, we use public APIs for data retrieval. We're working on developing our own API for developers. Stay tuned for updates!</p>
            </div>
            <div className="faq-item">
              <h4>Why is some district data estimated?</h4>
              <p>While we strive for accuracy, some district-level data may be estimated due to limited public APIs. We clearly indicate when data is estimated vs. official.</p>
            </div>
            <div className="faq-item">
              <h4>Can you add more countries/regions?</h4>
              <p>We're constantly expanding our coverage. If you need specific regional data, please contact us with your requirements.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact