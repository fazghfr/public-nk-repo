import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="hero">
        <h1>NipuKah</h1>
        <p>Securing Your Digital Experience</p>
      </div>
      
      <div className="content-section">
        <h2>About Our Company</h2>
        <div className="company-description">
          <p>
            We are an innovative digital solutions company dedicated to protecting you from the growing threat of fraudulent calls and texts by harnessing the power of today's leading artificial intelligence. Our team of technology experts specializes in integrating and applying cutting-edge AI to deliver a smart, seamless service that analyzes communications in real-time.
          </p>

          <p>
            Our solution utilizes sophisticated, continuously learning AI engines to identify and flag new scam tactics, providing an intelligent shield of protection for your phone. We believe in delivering security through smart application, offering a reliable service that provides tangible safety and measurable peace of mind.
          </p>

          <p>
            Whether you're looking to stop persistent spam, safeguard your financial data, or protect your family, our AI-powered service gives you the confidence to communicate safely.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;