import React from "react";

export default function Footer() {
  return (
    <section className="footer mt-4">
      <div className="container py-5">
        <div className="row">
          <div className="col-md-3 col-sm-6 mb-4">
            <h5>About Us</h5>
            <p>We provide high-quality solutions to help businesses grow and achieve their goals.</p>
          </div>
          <div className="col-md-3 col-sm-6 mb-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#">Home</a></li>
              <li><a href="#">Services</a></li>
              <li><a href="#">Portfolio</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div className="col-md-3 col-sm-6 mb-4">
            <h5>Contact</h5>
            <p>Email: info@biocon.com</p>
            <p>Phone: +91 9876543210</p>
            <p>Location: Bengaluru, India</p>
          </div>
          <div className="col-md-3 col-sm-6 mb-4">
            <h5>Follow Us</h5>
            <div className="social-links">
              <a href="https://www.facebook.com" target="_blank" rel="noreferrer"><i className="fa-brands fa-facebook" /></a>
              <a href="https://www.youtube.com" target="_blank" rel="noreferrer"><i className="fa-brands fa-youtube" /></a>
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer"><i className="fa-brands fa-instagram" /></a>
              <a href="#" rel="noreferrer"><i className="fa-solid fa-phone" /></a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom text-center py-3">
        <p className="mb-0">© 2025 Biocon | All Rights Reserved</p>
      </div>
    </section>
  );
}
