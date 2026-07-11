import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import './Contact.css';
import SocialDock from "./SocialDock";


export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!formData.message.trim()) {
      errors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters long';
    }
    
    return errors;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear field-specific error as user types
    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: '' });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call (like Formspree or EmailJS)
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      // Reset success status after a delay
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };



  return (
    <section id="contact" className="section">
      <div className="reveal active">
        <h2 className="section-title">Get in Touch</h2>
        <p className="section-subtitle">
          Have an interesting project, internship, or opportunity you'd like to discuss? Let's connect!
        </p>

        <div className="contact-grid grid-2">
          
          {/* Left Column: Social Links & Contact Info */}
          <div className="contact-info-panel glass-panel card-premium">
            <h3 className="info-title">Let's build something amazing</h3>
            <p className="info-desc">
              I am open to summer internships, research collaborations, software engineering roles, or just technical discussions about AI/ML. Feel free to reach out via email or connect with me on professional platforms!
            </p>

            <SocialDock />
          </div>

          {/* Right Column: Interactive Form */}
          <div className="contact-form-panel glass-panel card-premium">
            {submitSuccess ? (
              <div className="form-success-container">
                <CheckCircle2 size={60} className="success-icon" />
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for reaching out. I'll get back to you as soon as possible.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="contact-form" noValidate>
                {/* Name Field */}
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={formErrors.name ? 'input-error' : ''}
                    placeholder="Enter your name"
                  />
                  {formErrors.name && (
                    <span className="error-message">
                      <AlertCircle size={12} />
                      {formErrors.name}
                    </span>
                  )}
                </div>

                {/* Email Field */}
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={formErrors.email ? 'input-error' : ''}
                    placeholder="name@example.com"
                  />
                  {formErrors.email && (
                    <span className="error-message">
                      <AlertCircle size={12} />
                      {formErrors.email}
                    </span>
                  )}
                </div>

                {/* Message Field */}
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={formErrors.message ? 'input-error' : ''}
                    placeholder="Write your message here..."
                  ></textarea>
                  {formErrors.message && (
                    <span className="error-message">
                      <AlertCircle size={12} />
                      {formErrors.message}
                    </span>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary submit-btn"
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      Send Message
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
