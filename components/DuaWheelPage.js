"use client";

import { useState } from "react";
import { wheelItems } from "@/data/content";

export default function DuaWheelPage() {
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState(null);
  const [spinning, setSpinning] = useState(false);

  function spinWheel() {
    if (spinning) return;

    const selectedIndex = Math.floor(Math.random() * wheelItems.length);
    const segmentSize = 360 / wheelItems.length;
    // Chune hue hisse ka center upar walay pointer par lao.
    const targetAngle = 360 - selectedIndex * segmentSize;
    const currentTurns = Math.ceil(rotation / 360) * 360;

    setSpinning(true);
    setResult(null);
    setRotation(currentTurns + 1440 + targetAngle);

    window.setTimeout(() => {
      setResult(wheelItems[selectedIndex]);
      setSpinning(false);
    }, 2800);
  }

  return (
    <section className="page-card">
      <p className="eyebrow">Chhota Sa Game</p>
      <h2>Dua Wheel</h2>
      <p className="lead">Wheel ghumao aur is saal ki apni dua dekho.</p>

      <div className="wheel-wrap">
        <div className="wheel-pointer" />
        <div
          className="wheel"
          style={{ transform: `rotate(${rotation}deg)` }}
          aria-hidden="true"
        >
          {wheelItems.map((item, index) => (
            <span
              key={item.label}
              className="wheel-label"
              style={{
                transform: `rotate(${index * 60}deg) translateY(-82px)`,
              }}
            >
              {item.label}
            </span>
          ))}
          <span className="wheel-core">
            2027
            <br />
            Dua
          </span>
        </div>
      </div>

      <button
        className="primary-button"
        onClick={spinWheel}
        disabled={spinning}
      >
        {spinning ? "Ghoom raha hai..." : "Wheel Ghumao"}
      </button>

      {result && (
        <div className="wheel-result">
          <strong>{result.label}</strong>
          <p>{result.dua}</p>
        </div>
      )}
    </section>
  );
}
