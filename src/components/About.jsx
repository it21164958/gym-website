import React from "react";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about">
      <h2>About Us</h2>

      <p className="about-text">
        We are a modern fitness center dedicated to helping you stay strong,
        healthy, and confident. Our expert trainers and advanced equipment
        ensure the best results for every member.
      </p>

      <div className="about-cards">
        <div className="card">Certified Trainers</div>
        <div className="card">Modern Equipment</div>
        <div className="card">Friendly Environment</div>
      </div>
    </section>
  );
};

export default About;