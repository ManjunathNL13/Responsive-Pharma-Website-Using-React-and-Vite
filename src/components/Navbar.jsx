import React, { useEffect, useRef, useState } from "react";

/**
 * Navbar with search, dropdown & apps menu.
 * Uses public/partials/* images (logo)
 */
export default function Navbar() {
  const [appsOpen, setAppsOpen] = useState(false);
  const appsRef = useRef(null);

  useEffect(() => {
    function handleDocClick(e) {
      if (appsRef.current && !appsRef.current.contains(e.target)) {
        setAppsOpen(false);
      }
    }
    document.addEventListener("click", handleDocClick);
    return () => document.removeEventListener("click", handleDocClick);
  }, []);

  const quickApps = [
    { name: "Gmail", url: "https://gmail.com" },
    { name: "GitHub", url: "https://github.com" },
    { name: "YouTube", url: "https://youtube.com" },
    { name: "Facebook", url: "https://facebook.com" },
    { name: "Word", url: "#" },
    { name: "Notepad", url: "https://notion.so" },
    { name: "Drive", url: "https://drive.google.com" },
    { name: "LinkedIn", url: "https://linkedin.com" },
    { name: "Asana", url: "https://asana.com" },
  ];

  return (
    <nav id="nav" className="navbar navbar-expand-lg" style={{ backgroundColor: "#e3f2fd" }} data-bs-theme="light">
      <div className="container-fluid">
        <img className="navbar-brand" src="/partials/biocon-logo.png" alt="logo" />

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><a className="nav-link active" href="#home">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="#about">About</a></li>

            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">Dropdown</a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="#">Action</a></li>
                <li><a className="dropdown-item" href="#">Another action</a></li>
                <li><hr className="dropdown-divider" /></li>
                <li><a className="dropdown-item" href="#">Something else</a></li>
              </ul>
            </li>
          </ul>

          <form className="d-flex me-2" role="search" onSubmit={(e) => e.preventDefault()}>
            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
            <button className="btn btn-outline-success" type="submit">Search</button>
          </form>

          <div ref={appsRef} className="position-relative">
            <div
              className="apps-menu-btn"
              onClick={(e) => { e.stopPropagation(); setAppsOpen((s) => !s); }}
              aria-label="Quick apps"
            >
              <i className="fas fa-th" />
            </div>

            {appsOpen && (
              <div className="apps-dropdown active">
                <div className="apps-dropdown-header"><i className="fas fa-rocket" /> Quick Access Apps</div>
                <div className="apps-grid">
                  {quickApps.map((a) => (
                    <a key={a.name} className="app-item" href={a.url} target="_blank" rel="noreferrer">
                      <img src="/partials/biocon-logo.png" alt={a.name} className="app-icon" />
                      <span className="app-name">{a.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
