"use client";

import { useState } from "react";
import { duaCards } from "@/data/content";

export default function DuaCardsPage() {
  const [openCards, setOpenCards] = useState([]);

  function toggleCard(index) {
    setOpenCards((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  }

  return (
    <section className="page-card">
      <p className="eyebrow">Aap Ke Liye</p>
      <h2>Chaar Duayein</h2>
      <p className="lead">Har card par tap karo, dua khul jayegi.</p>

      <div className="dua-grid">
        {duaCards.map((card, index) => {
          const isOpen = openCards.includes(index);
          return (
            <button
              key={card.title}
              className={`dua-card ${isOpen ? "is-open" : ""}`}
              onClick={() => toggleCard(index)}
            >
              <span className="dua-card-inner">
                <span className="dua-card-face dua-card-front">
                  <strong>{card.title}</strong>
                  <small>Tap karo</small>
                </span>
                <span className="dua-card-face dua-card-back">{card.dua}</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
