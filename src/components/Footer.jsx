import React from "react";
import "./Footer.css";
import logo from "../assets/logo.png";
import insta from "../assets/instagram.png";
import fb from "../assets/facebook.png";
import yt from "../assets/youtube.png";
import tw from "../assets/twitter.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">

        {/* LOGO */}
        <div className="footer-logo">
          <img src={logo} alt="logo" />
        </div>

        {/* CONTACT 1 */}
        <div className="footer-box">
          <p>📍 Colombo, Sri Lanka</p>
          <p>📞 +94 77 123 4567</p>
          <p>📧 info@gym.com</p>
        </div>

        {/* CONTACT 2 */}
        <div className="footer-box">
          <p>📍 No.123, Main Street, Colombo</p>
          <p>📞 +94 71 456 7890</p>
          <p>📧 contact@fitzone.com</p>
        </div>

        {/* CONTACT 3 */}
        <div className="footer-box">
          <p>📍 45 Park Road, Colombo 05</p>
          <p>📞 +94 76 234 5678</p>
          <p>📧 support@fitnesshub.lk</p>
        </div>

      </div>

      {/* SOCIAL ICONS */}
      <div className="footer-social">
        <img src={insta} alt="instagram" />
        <img src={fb} alt="facebook" />
        <img src={yt} alt="youtube" />
        <img src={tw} alt="twitter" />
</div>

      {/* COPYRIGHT */}
      <p className="footer-copy">
        Copyright ©2026 All rights reserved | by Sayuri
      </p>
    </footer>
  );
};

export default Footer;