import React, { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./display-cards.css";

const playFX = (name) => {
  if (window.soundFX && typeof window.soundFX[name] === "function") window.soundFX[name]();
};

const pad2 = (n) => String(n).padStart(2, "0");

// Full-screen certificate viewer (portal to document.body). Escape or a click outside closes it.
function CertificateLightbox({ image, title, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    if (closeRef.current) closeRef.current.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div className="cert-modal-backdrop" onClick={onClose}>
      <div
        className="cert-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cert-modal-header">
          <span className="cert-modal-title">// CERTIFICATE: {title}</span>
          <button ref={closeRef} type="button" className="cert-modal-close-btn" onClick={onClose}>
            [CLOSE ✕]
          </button>
        </div>
        <div className="cert-modal-img-container">
          <img src={image} alt={title} className="cert-modal-img" />
        </div>
      </div>
    </div>,
    document.body
  );
}

// Certificate evidence console: index rail (7 labels with thumbnails) + featured certificate.
// Props keep the old API: cards, activeIndex, onSelectIndex.
export default function DisplayCards({ cards = [], activeIndex = 0, onSelectIndex }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const openBtnRef = useRef(null);
  const railRef = useRef(null);
  const touchStartRef = useRef(null);
  const swipedRef = useRef(false);

  const count = cards.length;
  const current = cards[activeIndex];

  const select = useCallback(
    (i) => {
      if (i === activeIndex || !onSelectIndex) return;
      onSelectIndex(i);
      playFX("cardHover");
    },
    [activeIndex, onSelectIndex]
  );

  const step = useCallback(
    (d) => {
      if (!count) return;
      select((activeIndex + d + count) % count);
    },
    [activeIndex, count, select]
  );

  const closeLightbox = useCallback(() => {
    playFX("cardClose");
    setLightboxOpen(false);
    requestAnimationFrame(() => {
      if (openBtnRef.current) openBtnRef.current.focus({ preventScroll: true });
    });
  }, []);

  const openLightbox = () => {
    if (!current || !current.image) return;
    playFX("cardSelect");
    setLightboxOpen(true);
  };

  // On narrow screens keep the selected label visible in the horizontal rail (scrolls the rail only)
  useEffect(() => {
    const rail = railRef.current;
    if (!rail || rail.scrollWidth <= rail.clientWidth + 2) return;
    const chip = rail.children[activeIndex];
    if (!chip) return;
    rail.scrollTo({
      left: chip.offsetLeft - (rail.clientWidth - chip.clientWidth) / 2,
      behavior: "smooth",
    });
  }, [activeIndex]);

  const handleKeyDown = (e) => {
    if (lightboxOpen) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  const handleTouchStart = (e) => {
    touchStartRef.current = e.touches[0].clientX;
    swipedRef.current = false;
  };

  const handleTouchEnd = (e) => {
    if (touchStartRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current;
    touchStartRef.current = null;
    if (Math.abs(dx) > 35) {
      swipedRef.current = true;
      step(dx < 0 ? 1 : -1);
    }
  };

  const handleStageClick = () => {
    // A swipe should not also open the viewer
    if (swipedRef.current) {
      swipedRef.current = false;
      return;
    }
    openLightbox();
  };

  if (!current) return null;

  return (
    <div className="cert-console" onKeyDown={handleKeyDown}>
      <div className="cert-body">
        <div className="cert-rail" ref={railRef}>
          <div className="cert-rail-head">
            <span>// INDEX</span>
            <span>{pad2(count)} ITEMS</span>
          </div>
          {cards.map((card, i) => {
            const active = i === activeIndex;
            return (
              <button
                key={i}
                type="button"
                className={`lab-tag-pill${active ? " active" : ""}`}
                aria-pressed={active}
                onClick={() => {
                  select(i);
                  playFX("pillSelect");
                }}
              >
                <img className="pill-thumb" src={card.image} alt="" loading="lazy" />
                <span className="pill-meta">
                  <span className="pill-num">{pad2(i + 1)} //</span>
                  <span className="pill-name">[{card.label || card.title}]</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="cert-feature">
          <div
            key={activeIndex}
            className="cert-stage"
            onClick={handleStageClick}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            title="Click to open full view"
          >
            <img className="cert-img" src={current.image} alt={current.title} />
          </div>

          <div className="cert-info">
            <div className="cert-info-top">
              <span className="cert-count">
                // CERT {pad2(activeIndex + 1)} / {pad2(count)}
              </span>
              <span className="cert-tag">{current.tag}</span>
            </div>
            <h3 className="cert-title">{current.title}</h3>
            <div className="cert-date">{current.date}</div>
            <p className="cert-desc">{current.description}</p>

            <div className="cert-actions">
              <button
                ref={openBtnRef}
                type="button"
                className="cert-open"
                onClick={openLightbox}
              >
                <span>[OPEN FULL VIEW ↗]</span>
              </button>
              <div className="cert-nav-row">
                <button type="button" className="cert-nav" onClick={() => step(-1)} aria-label="Previous certificate">
                  <ChevronLeft size={16} aria-hidden="true" />
                  <span>PREV</span>
                </button>
                <button type="button" className="cert-nav" onClick={() => step(1)} aria-label="Next certificate">
                  <span>NEXT</span>
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="cert-progress" aria-hidden="true">
              {cards.map((_, i) => (
                <span key={i} className={i <= activeIndex ? "on" : ""} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {lightboxOpen && current.image && (
        <CertificateLightbox image={current.image} title={current.title} onClose={closeLightbox} />
      )}
    </div>
  );
}
