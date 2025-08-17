import React from 'react';
import companyImage from '../assets/company-about.png';
import './About.css';

const About = () => {
  return (
    <div className="about">
      <div className="about-header">
        <h1>About Us</h1>
      </div>
      <div className="about-content">
        <div className="about-text">
          <p>
            Welcome to our company! We are a team of passionate professionals dedicated to 
            delivering high-quality solutions for our clients. With years of experience in 
            the industry, we have developed a deep understanding of what it takes to create 
            successful projects that meet and exceed expectations.
          </p>
          
          <p>
            Our mission is to provide innovative and reliable services that help businesses 
            grow and thrive in an ever-changing digital landscape. We believe in building 
            long-term relationships with our clients based on trust, transparency, and 
            exceptional results.
          </p>
          
          <p>
            What sets us apart is our commitment to excellence in every project we undertake. 
            We work closely with our clients to understand their unique needs and challenges, 
            and we tailor our approach to ensure the best possible outcome.
          </p>
        </div>
        
        <div className="about-image">
          <img src={companyImage} alt="Our Company" className="company-image" />
        </div>
      </div>
      
      <div className="values-section">
        <h2>Our Values</h2>
        <div className="values-grid">
          <div className="value-item">
            <h3>Innovation</h3>
            <p>We constantly explore new ideas and technologies to deliver cutting-edge solutions.</p>
          </div>
          
          <div className="value-item">
            <h3>Integrity</h3>
            <p>We maintain the highest standards of honesty and transparency in all our dealings.</p>
          </div>
          
          <div className="value-item">
            <h3>Excellence</h3>
            <p>We strive for perfection in everything we do, ensuring quality in every project.</p>
          </div>
          
          <div className="value-item">
            <h3>Collaboration</h3>
            <p>We believe in working together to achieve the best possible outcomes for our clients.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;