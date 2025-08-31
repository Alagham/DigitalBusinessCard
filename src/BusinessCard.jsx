import React from "react";
import BusinessCardimg2 from "./assets/BusinessCardimg2.jpg"
import {
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaDiscord,
} from "react-icons/fa";

export default function BusinessCard() {
  return (
    <div className="card">
      <img src={BusinessCardimg2} className="profile-img" />
      <h1 className="name">Alagbe Hamzah (hprime)</h1>
      <h3 className="title">
        <span className="typing">Software Developer</span>
      </h3>
      <div className="btn-group">
        <a href="mailto:hamzahalagbe27@gmail.com" className="btn email-btn">
          Email
        </a>
        <a
          href="https://www.linkedin.com/in/hamzah-adegbola-alagbe/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn linkedin-btn"
        >
          LinkedIn
        </a>
      </div>

      <div className="section">
        <h2>About</h2>
        <p>
          Passionate software developer with experience in building responsive,
          user-friendly applications. Skilled in React, CSS, and modern
          JavaScript.
        </p>
      </div>

      <div className="section">
        <h2>Interests</h2>
        <p>
          Tech enthusiast, open-source contributor,Team work energizer, coffee lover, and a fan of
          minimal UI design.
        </p>
      </div>

      <div className="social-icons">
        <a href="https://x.com/Ibnsoft" target="_blank" rel="noreferrer">
          <FaTwitter />
        </a>
        <a href="https://www.instagram.com/hprime1" target="_blank" rel="noreferrer">
          <FaInstagram />
        </a>
        <a href="https://www.linkedin.com/in/hamzah-adegbola-alagbe/" target="_blank" rel="noreferrer">
          <FaLinkedin />
        </a>
        <a href="https://github.com/Alagham" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>
        <a href="https://discord.com/channels/@hprime" target="_blank" rel="noreferrer">
          <FaDiscord />
        </a>
      </div>
    </div>
  );
}
