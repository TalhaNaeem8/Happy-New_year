"use client";

import { useEffect, useRef, useState } from "react";
import Background from "@/components/Background";
import DuaCardsPage from "@/components/DuaCardsPage";
import DuaWheelPage from "@/components/DuaWheelPage";
import EnvelopeGate from "@/components/EnvelopeGate";
import FamilyDuaPage from "@/components/FamilyDuaPage";
import FireworksPage from "@/components/FireworksPage";
import PageNavigation from "@/components/PageNavigation";
import WishPage from "@/components/WishPage";

const pages = [
  <WishPage key="wish" />,
  <DuaCardsPage key="duas" />,
  <FamilyDuaPage key="family" />,
  <DuaWheelPage key="wheel" />,
  <FireworksPage key="fireworks" />,
];

export default function HomePage() {
  const [opened, setOpened] = useState(false);
  const [page, setPage] = useState(0);
  const touchStartX = useRef(null);

  useEffect(() => {
    function handleKeyDown(event) {
      if (!opened) return;
      if (event.key === "ArrowRight") {
        setPage((current) => Math.min(pages.length - 1, current + 1));
      }
      if (event.key === "ArrowLeft") {
        setPage((current) => Math.max(0, current - 1));
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [opened]);

  function handleTouchStart(event) {
    touchStartX.current = event.touches[0].clientX;
  }

  function handleTouchEnd(event) {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    if (distance < -55) {
      setPage((current) => Math.min(pages.length - 1, current + 1));
    }
    if (distance > 55) {
      setPage((current) => Math.max(0, current - 1));
    }
    touchStartX.current = null;
  }

  return (
    <main className="site-shell">
      <Background />

      {!opened ? (
        <EnvelopeGate onOpen={() => setOpened(true)} />
      ) : (
        <div
          className="pages-shell"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="page-stage" key={page}>
            {pages[page]}
          </div>
          <PageNavigation page={page} setPage={setPage} />
        </div>
      )}
    </main>
  );
}
