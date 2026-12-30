"use client";

import { siteContent } from "@/data/content";

export default function EnvelopeGate({ onOpen }) {
  return (
    <section className="envelope-screen">
      <p className="eyebrow">Happy New Year {siteContent.year}</p>
      <h1>{siteContent.envelopeTitle}</h1>

      <button className="envelope" onClick={onOpen} aria-label="Lifafa kholo">
        <span className="envelope-flap" />
        <span className="envelope-seal">♥</span>
        <span className="envelope-year">{siteContent.year}</span>
      </button>

      <button className="primary-button" onClick={onOpen}>
        {siteContent.envelopeButton}
      </button>
    </section>
  );
}
