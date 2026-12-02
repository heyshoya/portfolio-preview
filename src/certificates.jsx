"use client";

import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import DisplayCards from "@/components/ui/display-cards";

const certificateCards = [
  {
    label: "PURSUIT '25 - WINNER",
    title: "Pursuit '25 // Winner",
    description: "Takeshi Castle — ISTE National Level Symposium (SSGMCE)",
    date: "March 2025",
    tag: "WINNER",
    image: "./certificates/cert-pursuit-winner.jpg",
  },
  {
    label: "PROJECT XPO 2K25",
    title: "Project Xpo 2K25",
    description: "National Level Project Competition — Padm. Dr. V.B. Kolte COE",
    date: "April 2025",
    tag: "PROJECT COMP",
    image: "./certificates/cert-project-xpo.jpg",
  },
  {
    label: "FABLAB - WEB DEV",
    title: "Digital FABLAB",
    description: "Web Development Module — Digital FABLAB at SSGMCE Shegaon",
    date: "2024–25",
    tag: "FABLAB",
    image: "./certificates/cert-web-development.jpg",
  },
  {
    label: "JAGDAMBA ELECTRICALS",
    title: "Jagdamba Electricals",
    description: "7-Day Industrial Training & Transformer Repair — Jagdamba Electricals & Engg.",
    date: "July 2024",
    tag: "INTERNSHIP",
    image: "./certificates/cert-jagdamba-training.jpg",
  },
  {
    label: "NXT WAVE - GEN AI MODEL",
    title: "NxtWave // Gen AI Model",
    description: "AI for Students: Build Your Own Generative AI Model Workshop",
    date: "Feb 2025",
    tag: "GEN AI MODEL",
    image: "./certificates/cert-nxtwave-genai.jpg",
  },
  {
    label: "HACKTOBERFEST '24",
    title: "Hacktoberfest '24",
    description: "Global Open Source Contribution — DigitalOcean & GitHub Community",
    date: "Oct 2024",
    tag: "OPEN SOURCE",
    image: "./certificates/cert-hacktoberfest.svg",
  },
  {
    label: "MS-CIT - 93% GRADE",
    title: "MS-CIT // 93% Distinction",
    description: "Maharashtra State Certificate in Information Technology (Score: 93/100)",
    date: "June 2022",
    tag: "MS-CIT 93%",
    image: "./certificates/cert-mscit-blank.svg",
  },
];

function DisplayCardsDemo() {
  // Starts on the Jagdamba Electricals certificate (index 3), as before
  const [activeIndex, setActiveIndex] = useState(3);

  return (
    <div className="display-cards-wrapper">
      <div className="display-cards-hud-top">
        <span className="hud-badge">// OFFICIAL CREDENTIALS &amp; CERTIFICATIONS</span>
        <span className="hud-badge solid">7 VERIFIED</span>
      </div>

      <DisplayCards
        cards={certificateCards}
        activeIndex={activeIndex}
        onSelectIndex={setActiveIndex}
      />

      <div className="display-cards-hud-bottom">
        <span>USE ← → OR SWIPE TO BROWSE • CLICK TO OPEN FULL VIEW</span>
        <span className="text-red">[{String(activeIndex + 1).padStart(2, "0")} / {String(certificateCards.length).padStart(2, "0")}]</span>
      </div>
    </div>
  );
}

export { DisplayCardsDemo };

const mountContainer = document.getElementById("certificatesCarouselRoot");
if (mountContainer) {
  const root = createRoot(mountContainer);
  root.render(<DisplayCardsDemo />);
}
