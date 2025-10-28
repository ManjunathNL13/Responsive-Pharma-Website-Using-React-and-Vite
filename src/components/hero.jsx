import React from "react";

/**
 * Simple hero with image and CTA buttons.
 * Uses /partials/hero.jpg from public folder.
 */
export default function Hero() {
  return (
    <section className="hero d-flex align-items-center">
      <div className="hero-photo">
        <img src="/partials/hero.jpg" alt="hero" />
      </div>
      <div className="hero-content">
        <h1>This is your space to Explore Biocon and Interact with our Team</h1>
        <div className="hero-buttons mt-3">
          <button className="btn btn-outline-primary me-2">Let's talk</button>
          <button className="btn btn-outline-primary"><i className="fa-solid fa-play" /> Watch Demo</button>
        </div>
      </div>
    </section>
  );
}
