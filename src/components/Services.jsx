import React from "react";
import "./Services.css";
import bgImage from "../assets/gym2.jpg";

const Services = () => {
  return (
    <section
  id="services"  
  className="services"
  style={{ backgroundImage: `url(${bgImage})` }}
>
      <div className="overlay"></div>

      <h2>Our Services</h2>

      <div className="service-cards">
        <div className="service-card">
          <h3>🏋️ Personal Training</h3>
          <p>
            Get customized workout plans from expert trainers to achieve your
            fitness goals faster and effectively.
          </p>
        </div>

        <div className="service-card">
          <h3>❤️ Cardio Programs</h3>
          <p>
            Improve your endurance and burn calories with high-energy cardio
            sessions designed for all fitness levels.
          </p>
        </div>

        <div className="service-card">
          <h3>🧘 Yoga Classes</h3>
          <p>
            Enhance flexibility and reduce stress with guided yoga sessions for
            both body and mind balance.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;