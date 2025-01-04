import React from "react";
//import "./ImpactSection.css";
import "../../public/styles.css";

const impactData = [
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="50"
        height="50"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-notebook-text"
      >
        <path d="M2 6h4" />
        <path d="M2 10h4" />
        <path d="M2 14h4" />
        <path d="M2 18h4" />
        <rect width="16" height="20" x="4" y="2" rx="2" />
        <path d="M9.5 8h5" />
        <path d="M9.5 12H16" />
        <path d="M9.5 16H14" />
      </svg>
    ),
    title: "Projects Completed",
    value: 50,
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="50"
        height="50"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-heart-pulse"
      >
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
      </svg>
    ),
    title: "Lives Impacted",
    value: 10000,
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="50"
        height="50"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-clock-8"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 8 14" />
      </svg>
    ),
    title: "Volunteer Hours",
    value: 5000,
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="50"
        height="50"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-handshake"
      >
        <path d="m11 17 2 2a1 1 0 1 0 3-3" />
        <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
        <path d="m21 3 1 11h-2" />
        <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
        <path d="M3 4h8" />
      </svg>
    ),
    title: "Community Partner",
    value: 25,
  },
];

const ImpactCard = ({ icon, title, value }) => (
  <div className="impact-card">
    <div className="impact-card-bg"></div>
    <div className="impact-card-icon">{icon}</div>
    <h3 className="impact-card-title">{title}</h3>
    <p className="impact-card-value">{value.toLocaleString()}</p>
  </div>
);

export default function ImpactSection() {
  return (
    <section className="impact-section">
      <div className="impact-floating-bg impact-floating-bg-1"></div>
      <div className="impact-floating-bg impact-floating-bg-2"></div>
      <div className="impact-container">
        <h2 className="impact-title">Our Impact</h2>
        <div className="impact-grid">
          {impactData.map((item, index) => (
            <div
              key={index}
              className="impact-card-container"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ImpactCard {...item} />
            </div>
          ))}
        </div>
        <div className="impact-description">
          <h3 className="impact-description-title">
            Making a Difference in Our Community
          </h3>
          <p className="impact-description-text">
            At Rotaract, we're committed to positive change. Through our
            dedicated volunteers and impactful projects, we've touched thousands
            of lives, fostered community partnerships, and contributed countless
            hours to make our world a better place. Join us in our mission to
            serve, learn, and grow together.
          </p>
          <a href="#join-us" className="impact-cta">
            Get Involved
          </a>
        </div>
      </div>
    </section>
  );
}
