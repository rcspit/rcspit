// import React from "react";
// import "../landing-page/Impact/styles.css";

// const impactData = [
//   {
//     icon: (
//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         width="50"
//         height="50"
//         viewBox="0 0 24 24"
//         fill="none"
//         stroke="currentColor"
//         stroke-width="2"
//         stroke-linecap="round"
//         stroke-linejoin="round"
//         className="lucide lucide-notebook-text"
//       >
//         <path d="M2 6h4" />
//         <path d="M2 10h4" />
//         <path d="M2 14h4" />
//         <path d="M2 18h4" />
//         <rect width="16" height="20" x="4" y="2" rx="2" />
//         <path d="M9.5 8h5" />
//         <path d="M9.5 12H16" />
//         <path d="M9.5 16H14" />
//       </svg>
//     ),
//     title: "Projects Completed",
//     value: 50,
//   },
//   {
//     icon: (
//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         width="50"
//         height="50"
//         viewBox="0 0 24 24"
//         fill="none"
//         stroke="currentColor"
//         stroke-width="2"
//         stroke-linecap="round"
//         stroke-linejoin="round"
//         className="lucide lucide-heart-pulse"
//       >
//         <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
//         <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
//       </svg>
//     ),
//     title: "Lives Impacted",
//     value: 10000,
//   },
//   {
//     icon: (
//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         width="50"
//         height="50"
//         viewBox="0 0 24 24"
//         fill="none"
//         stroke="currentColor"
//         stroke-width="2"
//         stroke-linecap="round"
//         stroke-linejoin="round"
//         className="lucide lucide-clock-8"
//       >
//         <circle cx="12" cy="12" r="10" />
//         <polyline points="12 6 12 12 8 14" />
//       </svg>
//     ),
//     title: "Volunteer Hours",
//     value: 5000,
//   },
//   {
//     icon: (
//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         width="50"
//         height="50"
//         viewBox="0 0 24 24"
//         fill="none"
//         stroke="currentColor"
//         stroke-width="2"
//         stroke-linecap="round"
//         stroke-linejoin="round"
//         className="lucide lucide-handshake"
//       >
//         <path d="m11 17 2 2a1 1 0 1 0 3-3" />
//         <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
//         <path d="m21 3 1 11h-2" />
//         <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
//         <path d="M3 4h8" />
//       </svg>
//     ),
//     title: "Community Partner",
//     value: 25,
//   },
// ];

// interface ImpactCardProps {
//   icon: React.ReactNode;
//   title: string;
//   value: number;
// }

// const ImpactCard: React.FC<ImpactCardProps> = ({ icon, title, value }) => (
//   <div className="impact-card">
//     <div className="impact-card-bg"></div>
//     <div className="impact-card-icon">{icon}</div>
//     <h3 className="impact-card-title">{title}</h3>
//     <p className="impact-card-value">{value.toLocaleString()}</p>
//   </div>
// );

// export default function ImpactSection() {
//   return (
//     <section className="impact-section">
//       <div className="impact-floating-bg impact-floating-bg-1"></div>
//       <div className="impact-floating-bg impact-floating-bg-2"></div>
//       <div className="impact-container">
//         <h2 className="impact-title">Our Impact</h2>
//         <div className="impact-grid">
//           {impactData.map((item, index) => (
//             <div
//               key={index}
//               className="impact-card-container"
//               style={{ animationDelay: `${index * 0.1}s` }}
//             >
//               <ImpactCard {...item} />
//             </div>
//           ))}
//         </div>
//         <div className="impact-description">
//           <h3 className="impact-description-title">
//             Making a Difference in Our Community
//           </h3>
//           <p className="impact-description-text">
//             At Rotaract, we&apos;re committed to positive change. Through our
//             dedicated volunteers and impactful projects, we&apos;ve touched thousands
//             of lives, fostered community partnerships, and contributed countless
//             hours to make our world a better place. Join us in our mission to
//             serve, learn, and grow together.
//           </p>
//           <a href="#join-us" className="impact-cta">
//             Get Involved
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import React from "react";
import { motion } from "framer-motion";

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
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-notebook-text"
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
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-heart-pulse"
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
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-clock-8"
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
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-handshake"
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

interface ImpactCardProps {
  icon: React.ReactNode;
  title: string;
  value: number;
}

const ImpactCard: React.FC<ImpactCardProps> = ({ icon, title, value }) => (
  <div className="relative bg-white rounded-2xl shadow-lg p-8 text-center overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
    <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-200 opacity-0 transition-opacity duration-300 hover:opacity-100 z-0"></div>
    <div className="relative z-10">
      <div className="inline-block bg-blue-600 text-white text-4xl rounded-full p-4 mb-4">
        {icon}
      </div>
      <h3 className="text-xl text-blue-800 font-bold mb-2">{title}</h3>
      <p className="text-3xl text-blue-900 font-bold">{value.toLocaleString()}</p>
    </div>
  </div>
);

export default function ImpactSection() {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20 overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl opacity-10 animate-float"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300 rounded-full filter blur-3xl opacity-10 animate-float animation-delay-3000"></div>
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-4xl font-bold text-center mb-12 animate-fadeIn">Our Impact</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {impactData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ImpactCard {...item} />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-16">
          <h3 className="text-2xl font-semibold text-blue-100 mb-4">
            Making a Difference in Our Community
          </h3>
          <p className="max-w-3xl mx-auto text-lg text-blue-50 leading-relaxed mb-8">
            At Rotaract, we&apos;re committed to positive change. Through our
            dedicated volunteers and impactful projects, we&apos;ve touched thousands
            of lives, fostered community partnerships, and contributed countless
            hours to make our world a better place. Join us in our mission to
            serve, learn, and grow together.
          </p>
          <a
            href="#join-us"
            className="inline-block px-8 py-3 bg-white text-blue-600 font-bold rounded-full transition-all duration-300 hover:bg-blue-100 hover:scale-105"
          >
            Get Involved
          </a>
        </div>
      </div>
    </section>
  );
}

