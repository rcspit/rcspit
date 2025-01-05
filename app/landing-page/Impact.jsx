import { motion } from "framer-motion";

export default function Impact() {
  return (
    <section
      className="container mx-auto px-4 py-16 md:py-24"
      style={{
        maxWidth: "1280px",
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
        gap: "2rem",
        flexDirection: "column",
      }}
    >
      <style jsx>{`
        @media (min-width: 768px) {
          .container {
            flex-direction: row;
            justify-content: space-between;
          }
        }

        .text-title {
          font-size: 2.5rem;
          font-weight: bold;
          color: #333;
        }

        .text-title span {
          color: #00bcd4;
        }

        .text-muted-foreground {
          color: #6c757d;
          line-height: 1.6;
        }

        .relative {
          position: relative;
          width: 12rem;
          height: 12rem;
        }

        @media (min-width: 768px) {
          .relative {
            width: 16rem;
            height: 16rem;
          }
        }

        .bg-blue-500 {
          background: linear-gradient(135deg, #00bcd4, #1e90ff);
          border-radius: 9999px;
          animation: spin 12s linear infinite;
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .logo-text {
          font-weight: bold;
          color: white;
          font-size: 1.5rem;
          text-align: center;
        }
      `}</style>

      <div className="grid gap-8 md:grid-cols-2 items-center">
        {/* Left Section: About Us */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
          style={{ maxWidth: "50%", textAlign: "left" }}
        >
          <h2 className="text-title">
            About <span>Us</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Rotaract club of S.P.I.T. is an institution-based Rotaract club
            belonging to Rotaract district 3141. It is sponsored by the Rotary
            Club of Mumbai Juhu. The club was chartered in 2012. We promote
            holistic development in individuals working for the betterment of
            society through impactful projects.
          </p>
        </motion.div>

        {/* Right Section: Spinning Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center md:justify-end"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500">
              <svg
                className="w-full h-full"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M50 100c27.614 0 50-22.386 50-50S77.614 0 50 0 0 22.386 0 50s22.386 50 50 50zm0-10c22.091 0 40-17.909 40-40S72.091 10 50 10 10 27.909 10 50s17.909 40 40 40z"
                  fill="currentColor"
                />
                {Array.from({ length: 12 }).map((_, i) => (
                  <rect
                    key={i}
                    x="48"
                    y="0"
                    width="4"
                    height="20"
                    fill="currentColor"
                    transform={`rotate(${i * 30} 50 50)`}
                  />
                ))}
              </svg>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="logo-text">RC-SPIT</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
