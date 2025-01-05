"use client";

import React from "react";
import CountUp from "react-countup";

const styles: { [key: string]: React.CSSProperties } = {
  background: {
    minHeight: "400px",
    width: "100%",
    background: "linear-gradient(to top, #0284c7, #38bdf8, #3b82f6)",
    color: "white",
    display: "flex",
    justifyContent: "center",
    padding: "2rem",
    boxSizing: "border-box",
    fontFamily: "'Poppins', sans-serif",
  },
  container: {
    display: "flex",
    flexDirection: "row", // Set to row to align elements horizontally
    justifyContent: "space-between",
    alignItems: "center",
    maxWidth: "1200px",
    margin: "0 auto",
    width: "100%",
  },
  section: {
    textAlign: "center",
    flex: 1,
    fontFamily: "'Kanit', sans-serif",
    padding: "0 1rem",
  },
  number: {
    fontSize: "4rem",
    fontWeight: "bold",
    marginBottom: "0.5rem",
    fontFamily: "'PT Serif', serif",
  },
  label: {
    fontSize: "1.5rem",
    fontWeight: "300",
    fontFamily: "'Kanit', sans-serif",
  },
  quote: {
    fontSize: "1rem",
    lineHeight: "1.5",
    maxWidth: "300px",
    margin: "0 auto",
    fontFamily: "'Poppins', sans-serif",
  },
};

function Counter() {
  return (
    <div style={styles.background}>
      <div style={styles.container}>
        <div style={styles.section}>
          <div style={styles.number}>
            <CountUp start={1000} end={2012} duration={4} />
          </div>
          <h3 style={styles.label}>Since We Started</h3>
        </div>

        <div style={styles.section}>
          <div style={styles.quote}>
            <p>The best way to </p>
            <p>find yourself is </p>
            <p>by lossing yourslef</p>
            <p>in Service of others</p>
            <p>Love is Service</p>
            <p style={{ marginTop: "1rem" }}>—Mahatama Gandhi</p>
          </div>
        </div>

        <div style={styles.section}>
          <div style={styles.number}>
            <CountUp start={0} end={10000} duration={5} />
          </div>
          <h3 style={styles.label}>Number Of Volunteers</h3>
        </div>
      </div>
    </div>
  );
}

export default Counter;
