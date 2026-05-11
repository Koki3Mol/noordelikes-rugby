'use client'

import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // You can integrate with a form service or API route here
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <section id="contact" className="contact">
      <h2>Contact Us</h2>
      <div className="contact-container">
        <div className="contact-info">
          <div className="info-item">
            <i className="fas fa-map-marker-alt"></i>
            <p>101 Vermikuliet St, Polokwane Ext 8, Polokwane, 0700</p>
          </div>
          <div className="info-item">
            <i className="fas fa-phone"></i>
            <p>+27 (0)15 123 4567</p>
          </div>
          <div className="info-item">
            <i className="fas fa-envelope"></i>
            <p>info@noordelikes.co.za</p>
          </div>
          <div className="info-item">
            <i className="fab fa-facebook"></i>
            <p>
              <a href="https://www.facebook.com/Pietersburgnoordelikesrugby/" target="_blank" rel="noopener noreferrer">
                Pietersburgnoordelikesrugby
              </a>
            </p>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
          />
          <textarea
            name="message"
            placeholder="Message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit" className="submit-button">
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}