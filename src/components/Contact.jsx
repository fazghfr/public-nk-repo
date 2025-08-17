import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact">
      <div className="contact-header">
        <h1>Contact Us</h1>
      </div>
      <div className="contact-content">
        <div className="contact-info">
          <div className="contact-item">
            <h3>Email</h3>
            <p>official.nipukah@gmail.com</p>
          </div>
          
          <div className="contact-item">
            <h3>WhatsApp</h3>
            <p>+62 851 8075 1764</p>
          </div>
          
          {/*<div className="contact-item">*/}
          {/*  <h3>Email</h3>*/}
          {/*  <p>123 Business Street<br />City, State 12345</p>*/}
          {/*</div>*/}
        </div>
        
        {/* <div className="contact-form">
          <h3>Send us a message</h3>
          <form>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" required></textarea>
            </div>
            
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div> */}
      </div>
      
      {/*<div className="map-container">*/}
      {/*  <div>Interactive Map Placeholder</div>*/}
      {/*</div>*/}
    </div>
  );
};

export default Contact;