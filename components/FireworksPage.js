"use client";

import { useRef, useState } from "react";
import FireworksCanvas from "./FireworksCanvas";
import { siteContent } from "@/data/content";

export default function FireworksPage() {
  const fireworksRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  function launchFireworks() {
    fireworksRef.current?.launch();
    setRevealed(true);
  }

  return (
    <section className="page-card finale-card">
      <FireworksCanvas ref={fireworksRef} />
      <p className="eyebrow">Aakhri Surprise</p>
      <h2>{siteContent.finalTitle}</h2>

      {revealed ? (
        <p className="family-dua">{siteContent.finalDua}</p>
      ) : (
        <p className="lead">Button dabao aur aatishbazi dekho.</p>
      )}

      <button className="fireworks-button" onClick={launchFireworks}>
        🎆 {siteContent.fireworksButton}
      </button>
    </section>
  );
}
