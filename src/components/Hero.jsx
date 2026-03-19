import React from "react";
import "./Hero.css";
import bgImage from "../assets/gym.jpeg";

const Hero = () => {
  return (
    <section
  id="home"   
  className="hero"
  style={{ backgroundImage: `url(${bgImage})` }}
>
      <div className="overlay"></div>

      <div className="hero-content">
        <h1>
          Transform Your Body <br />
          <span>Today</span>
        </h1>

        <p>
          Join our gym and achieve your fitness goals with expert trainers
          and modern equipment.
        </p>

        <div className="buttons">
          <button className="btn primary">Join Now</button>
          <button className="btn outline">View Plans</button>
        </div>

    {/* STATS BELOW BUTTONS */}
  <div className="stats">
    <div className="stat">
      <h2>500+</h2>
      <p>Members</p>
    </div>

    <div className="stat">
      <h2>20+</h2>
      <p>Trainers</p>
    </div>

    <div className="stat">
      <h2>10</h2>
      <p>Years Experience</p>
    </div>
 </div>
</div>
    </section>
  );
};

export default Hero;