import { useState } from 'react'

import './App.css'


const CYCLE_SECONDS = 6;

const styles = `
@keyframes tl-red-cycle {
  0%, 50% { opacity: 1; }
  50.01%, 100% { opacity: 0.15; }
}
@keyframes tl-yellow-cycle {
  0%, 33.3% { opacity: 0.15; }
  33.31%, 50% { opacity: 1; }
  50.01%, 83.3% { opacity: 0.15; }
  83.31%, 100% { opacity: 1; }
}
@keyframes tl-green-cycle {
  0%, 50% { opacity: 0.15; }
  50.01%, 83.3% { opacity: 1; }
  83.31%, 100% { opacity: 0.15; }
}
`;

const wrapperStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "2rem 0",
};

const housingStyle = {
  background: "#2b2b2b",
  borderRadius: "14px",
  padding: "16px",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};

const lightBaseStyle = {
  width: "56px",
  height: "56px",
  borderRadius: "50%",
};

const poleStyle = {
  width: "8px",
  height: "70px",
  background: "#555",
};

const baseStyle = {
  width: "60px",
  height: "10px",
  background: "#555",
  borderRadius: "2px",
};

export default function TrafficLight() {
  return (
    <div style={wrapperStyle}>
      <style>{styles}</style>
      <div style={housingStyle}>
        <div
          style={{
            ...lightBaseStyle,
            background: "#e24b4a",
            animation: `tl-red-cycle ${CYCLE_SECONDS}s infinite`,
          }}
        />
        <div
          style={{
            ...lightBaseStyle,
            background: "#f0b429",
            animation: `tl-yellow-cycle ${CYCLE_SECONDS}s infinite`,
          }}
        />
        <div
          style={{
            ...lightBaseStyle,
            background: "#3fae5a",
            animation: `tl-green-cycle ${CYCLE_SECONDS}s infinite`,
          }}
        />
      </div>
      <div style={poleStyle} />
      <div style={baseStyle} />
    </div>
  );
}



























