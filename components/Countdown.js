"use client";

import { useEffect, useState } from "react";

function getTimeLeft() {
  const target = new Date("2027-01-01T00:00:00+05:00").getTime();
  const diff = Math.max(0, target - Date.now());

  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

export default function Countdown() {
  const [time, setTime] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    [time.days, "Din"],
    [time.hours, "Ghantay"],
    [time.minutes, "Minute"],
    [time.seconds, "Second"],
  ];

  return (
    <div className="countdown" aria-label="2027 anay mein baqi waqt">
      {units.map(([value, label]) => (
        <div className="countdown-box" key={label}>
          <strong>{String(value).padStart(2, "0")}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
