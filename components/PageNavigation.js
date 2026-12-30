"use client";

import { pageNames } from "@/data/content";

export default function PageNavigation({ page, setPage }) {
  const totalPages = pageNames.length;

  return (
    <nav className="page-navigation" aria-label="Pages">
      <button
        className="nav-button"
        onClick={() => setPage(Math.max(0, page - 1))}
        disabled={page === 0}
      >
        ← Pichla
      </button>

      <div className="page-dots">
        {pageNames.map((name, index) => (
          <button
            key={name}
            className={index === page ? "dot is-active" : "dot"}
            onClick={() => setPage(index)}
            aria-label={`${name} page`}
          />
        ))}
        <span>
          {page + 1} / {totalPages}
        </span>
      </div>

      <button
        className="nav-button"
        onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
        disabled={page === totalPages - 1}
      >
        Agla →
      </button>
    </nav>
  );
}
