import React from "react";

/**
 * Left vertical card list and right detail panel.
 * activeCard & setActiveCard come from parent App.
 */
export default function CardSection({ activeCard, setActiveCard }) {
  const cards = [
    { id: "card1", title: "Card 1", img: "/image.png", detailTitle: "Card 1 Full Title", detailText: "Detailed description for Card 1 goes here." },
    { id: "card2", title: "Card 2", img: "/image.png", detailTitle: "Card 2 Full Title", detailText: "Detailed description for Card 2 goes here." },
    { id: "card3", title: "Card 3", img: "/image.png", detailTitle: "Card 3 Full Title", detailText: "Detailed description for Card 3 goes here." },
  ];

  const current = cards.find((c) => c.id === activeCard) || cards[0];

  return (
    <section className="project-section d-flex">
      <div className="card-list me-3">
        {cards.map((c) => (
          <div
            key={c.id}
            className={`card mb-2 card-item ${activeCard === c.id ? "border-primary" : ""}`}
            style={{ width: "12rem", cursor: "pointer" }}
            onClick={() => setActiveCard(c.id)}
          >
            <img src={c.img} className="card-img-top" alt={c.title} />
            <div className="card-body p-2">
              <h6 className="card-title">{c.title}</h6>
            </div>
          </div>
        ))}
      </div>

      <div className="card-detail flex-grow-1">
        <div className="detail-wrapper">
          <div className="detail-content active">
            <div className="card h-100">
              <img src={current.img} className="card-img-top" alt={current.detailTitle} />
              <div className="card-body">
                <h5 className="card-title">{current.detailTitle}</h5>
                <p className="card-text">{current.detailText}</p>
                <a href="#" className="btn btn-outline-primary">Go somewhere</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
