import { useEffect, useRef, useState } from "react";

// ─── Mandala SVG ────────────────────────────────────────────────────────────
function MandalaSVG({
  size = 400,
  opacity = 0.15,
}: { size?: number; opacity?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      style={{ opacity }}
      aria-hidden="true"
    >
      <g transform="translate(100,100)">
        {/* Outer ring */}
        <circle
          r="95"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.5"
        />
        <circle
          r="85"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.3"
        />
        {/* Petals outer */}
        <ellipse
          key="po0"
          rx="8"
          ry="35"
          transform="rotate(0.0) translate(0,-55)"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.6"
        />
        <ellipse
          key="po1"
          rx="8"
          ry="35"
          transform="rotate(22.5) translate(0,-55)"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.6"
        />
        <ellipse
          key="po2"
          rx="8"
          ry="35"
          transform="rotate(45.0) translate(0,-55)"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.6"
        />
        <ellipse
          key="po3"
          rx="8"
          ry="35"
          transform="rotate(67.5) translate(0,-55)"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.6"
        />
        <ellipse
          key="po4"
          rx="8"
          ry="35"
          transform="rotate(90.0) translate(0,-55)"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.6"
        />
        <ellipse
          key="po5"
          rx="8"
          ry="35"
          transform="rotate(112.5) translate(0,-55)"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.6"
        />
        <ellipse
          key="po6"
          rx="8"
          ry="35"
          transform="rotate(135.0) translate(0,-55)"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.6"
        />
        <ellipse
          key="po7"
          rx="8"
          ry="35"
          transform="rotate(157.5) translate(0,-55)"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.6"
        />
        <ellipse
          key="po8"
          rx="8"
          ry="35"
          transform="rotate(180.0) translate(0,-55)"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.6"
        />
        <ellipse
          key="po9"
          rx="8"
          ry="35"
          transform="rotate(202.5) translate(0,-55)"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.6"
        />
        <ellipse
          key="po10"
          rx="8"
          ry="35"
          transform="rotate(225.0) translate(0,-55)"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.6"
        />
        <ellipse
          key="po11"
          rx="8"
          ry="35"
          transform="rotate(247.5) translate(0,-55)"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.6"
        />
        <ellipse
          key="po12"
          rx="8"
          ry="35"
          transform="rotate(270.0) translate(0,-55)"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.6"
        />
        <ellipse
          key="po13"
          rx="8"
          ry="35"
          transform="rotate(292.5) translate(0,-55)"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.6"
        />
        <ellipse
          key="po14"
          rx="8"
          ry="35"
          transform="rotate(315.0) translate(0,-55)"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.6"
        />
        <ellipse
          key="po15"
          rx="8"
          ry="35"
          transform="rotate(337.5) translate(0,-55)"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.6"
        />
        {/* Petals mid */}
        <ellipse
          key="pm0"
          rx="6"
          ry="25"
          transform="rotate(0) translate(0,-38)"
          fill="oklch(0.78 0.14 75 / 0.08)"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.5"
        />
        <ellipse
          key="pm1"
          rx="6"
          ry="25"
          transform="rotate(30) translate(0,-38)"
          fill="oklch(0.78 0.14 75 / 0.08)"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.5"
        />
        <ellipse
          key="pm2"
          rx="6"
          ry="25"
          transform="rotate(60) translate(0,-38)"
          fill="oklch(0.78 0.14 75 / 0.08)"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.5"
        />
        <ellipse
          key="pm3"
          rx="6"
          ry="25"
          transform="rotate(90) translate(0,-38)"
          fill="oklch(0.78 0.14 75 / 0.08)"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.5"
        />
        <ellipse
          key="pm4"
          rx="6"
          ry="25"
          transform="rotate(120) translate(0,-38)"
          fill="oklch(0.78 0.14 75 / 0.08)"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.5"
        />
        <ellipse
          key="pm5"
          rx="6"
          ry="25"
          transform="rotate(150) translate(0,-38)"
          fill="oklch(0.78 0.14 75 / 0.08)"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.5"
        />
        <ellipse
          key="pm6"
          rx="6"
          ry="25"
          transform="rotate(180) translate(0,-38)"
          fill="oklch(0.78 0.14 75 / 0.08)"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.5"
        />
        <ellipse
          key="pm7"
          rx="6"
          ry="25"
          transform="rotate(210) translate(0,-38)"
          fill="oklch(0.78 0.14 75 / 0.08)"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.5"
        />
        <ellipse
          key="pm8"
          rx="6"
          ry="25"
          transform="rotate(240) translate(0,-38)"
          fill="oklch(0.78 0.14 75 / 0.08)"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.5"
        />
        <ellipse
          key="pm9"
          rx="6"
          ry="25"
          transform="rotate(270) translate(0,-38)"
          fill="oklch(0.78 0.14 75 / 0.08)"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.5"
        />
        <ellipse
          key="pm10"
          rx="6"
          ry="25"
          transform="rotate(300) translate(0,-38)"
          fill="oklch(0.78 0.14 75 / 0.08)"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.5"
        />
        <ellipse
          key="pm11"
          rx="6"
          ry="25"
          transform="rotate(330) translate(0,-38)"
          fill="oklch(0.78 0.14 75 / 0.08)"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.5"
        />
        {/* Inner ring */}
        <circle
          r="20"
          fill="none"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.8"
        />
        <circle
          r="12"
          fill="oklch(0.78 0.14 75 / 0.15)"
          stroke="oklch(0.78 0.14 75)"
          strokeWidth="0.5"
        />
        {/* Star center */}
        <line
          key="sl0"
          x1="0"
          y1="-8"
          x2="0"
          y2="-18"
          transform="rotate(0)"
          stroke="oklch(0.82 0.16 78)"
          strokeWidth="0.8"
        />
        <line
          key="sl1"
          x1="0"
          y1="-8"
          x2="0"
          y2="-18"
          transform="rotate(45)"
          stroke="oklch(0.82 0.16 78)"
          strokeWidth="0.8"
        />
        <line
          key="sl2"
          x1="0"
          y1="-8"
          x2="0"
          y2="-18"
          transform="rotate(90)"
          stroke="oklch(0.82 0.16 78)"
          strokeWidth="0.8"
        />
        <line
          key="sl3"
          x1="0"
          y1="-8"
          x2="0"
          y2="-18"
          transform="rotate(135)"
          stroke="oklch(0.82 0.16 78)"
          strokeWidth="0.8"
        />
        <line
          key="sl4"
          x1="0"
          y1="-8"
          x2="0"
          y2="-18"
          transform="rotate(180)"
          stroke="oklch(0.82 0.16 78)"
          strokeWidth="0.8"
        />
        <line
          key="sl5"
          x1="0"
          y1="-8"
          x2="0"
          y2="-18"
          transform="rotate(225)"
          stroke="oklch(0.82 0.16 78)"
          strokeWidth="0.8"
        />
        <line
          key="sl6"
          x1="0"
          y1="-8"
          x2="0"
          y2="-18"
          transform="rotate(270)"
          stroke="oklch(0.82 0.16 78)"
          strokeWidth="0.8"
        />
        <line
          key="sl7"
          x1="0"
          y1="-8"
          x2="0"
          y2="-18"
          transform="rotate(315)"
          stroke="oklch(0.82 0.16 78)"
          strokeWidth="0.8"
        />
        <circle r="4" fill="oklch(0.78 0.14 75)" />
      </g>
    </svg>
  );
}

// ─── Floral Corner ───────────────────────────────────────────────────────────
function FloralCorner({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      width="80"
      height="80"
      viewBox="0 0 80 80"
      style={{ transform: flip ? "scale(-1,1)" : undefined, opacity: 0.7 }}
      aria-hidden="true"
    >
      <path
        d="M5,5 Q30,5 5,30"
        fill="none"
        stroke="oklch(0.78 0.14 75)"
        strokeWidth="1.5"
      />
      <path
        d="M5,5 Q5,30 30,5"
        fill="none"
        stroke="oklch(0.78 0.14 75)"
        strokeWidth="1.5"
      />
      <circle cx="5" cy="5" r="2" fill="oklch(0.78 0.14 75)" />
      <circle
        cx="22"
        cy="10"
        r="3"
        fill="none"
        stroke="oklch(0.78 0.14 75)"
        strokeWidth="1"
      />
      <circle
        cx="10"
        cy="22"
        r="3"
        fill="none"
        stroke="oklch(0.78 0.14 75)"
        strokeWidth="1"
      />
      <path
        d="M15,8 Q25,15 20,25"
        fill="none"
        stroke="oklch(0.78 0.14 75 / 0.5)"
        strokeWidth="0.8"
      />
      <circle cx="20" cy="25" r="2" fill="oklch(0.82 0.16 78 / 0.6)" />
      <circle cx="22" cy="10" r="1" fill="oklch(0.78 0.14 75)" />
    </svg>
  );
}

// ─── Gold Divider ────────────────────────────────────────────────────────────
function GoldDivider() {
  return (
    <div className="ornate-divider my-8 px-4">
      <span style={{ color: "oklch(0.78 0.14 75)", fontSize: "1.2rem" }}>
        ✦
      </span>
      <span style={{ color: "oklch(0.78 0.14 75)", fontSize: "0.8rem" }}>
        ❧
      </span>
      <span style={{ color: "oklch(0.78 0.14 75)", fontSize: "1.5rem" }}>
        ❋
      </span>
      <span style={{ color: "oklch(0.78 0.14 75)", fontSize: "0.8rem" }}>
        ❧
      </span>
      <span style={{ color: "oklch(0.78 0.14 75)", fontSize: "1.2rem" }}>
        ✦
      </span>
    </div>
  );
}

// ─── Petal Component ─────────────────────────────────────────────────────────
const _PETALS = ["🌸", "🌺", "🪷", "🌹"];

function FallingPetals() {
  const petals = [
    {
      id: "p0",
      emoji: "🌸",
      left: "2%",
      delay: "0s",
      duration: "6s",
      size: "0.8rem",
    },
    {
      id: "p1",
      emoji: "🌺",
      left: "7.5%",
      delay: "0.7s",
      duration: "7s",
      size: "1.1rem",
    },
    {
      id: "p2",
      emoji: "🪷",
      left: "13%",
      delay: "1.4s",
      duration: "8s",
      size: "1.4rem",
    },
    {
      id: "p3",
      emoji: "🌹",
      left: "18.5%",
      delay: "2.1s",
      duration: "6s",
      size: "0.8rem",
    },
    {
      id: "p4",
      emoji: "🌸",
      left: "24%",
      delay: "2.8s",
      duration: "7s",
      size: "1.1rem",
    },
    {
      id: "p5",
      emoji: "🌺",
      left: "29.5%",
      delay: "3.5s",
      duration: "8s",
      size: "1.4rem",
    },
    {
      id: "p6",
      emoji: "🪷",
      left: "35%",
      delay: "4.2s",
      duration: "9s",
      size: "0.8rem",
    },
    {
      id: "p7",
      emoji: "🌹",
      left: "40.5%",
      delay: "4.9s",
      duration: "6s",
      size: "1.1rem",
    },
    {
      id: "p8",
      emoji: "🌸",
      left: "46%",
      delay: "5.6s",
      duration: "7s",
      size: "1.4rem",
    },
    {
      id: "p9",
      emoji: "🌺",
      left: "51.5%",
      delay: "6.3s",
      duration: "8s",
      size: "0.8rem",
    },
    {
      id: "p10",
      emoji: "🪷",
      left: "57%",
      delay: "7s",
      duration: "9s",
      size: "1.1rem",
    },
    {
      id: "p11",
      emoji: "🌹",
      left: "62.5%",
      delay: "7.7s",
      duration: "6s",
      size: "1.4rem",
    },
    {
      id: "p12",
      emoji: "🌸",
      left: "68%",
      delay: "8.4s",
      duration: "7s",
      size: "0.8rem",
    },
    {
      id: "p13",
      emoji: "🌺",
      left: "73.5%",
      delay: "9.1s",
      duration: "8s",
      size: "1.1rem",
    },
    {
      id: "p14",
      emoji: "🪷",
      left: "79%",
      delay: "9.8s",
      duration: "9s",
      size: "1.4rem",
    },
    {
      id: "p15",
      emoji: "🌹",
      left: "84.5%",
      delay: "0.3s",
      duration: "6s",
      size: "0.8rem",
    },
    {
      id: "p16",
      emoji: "🌸",
      left: "90%",
      delay: "1s",
      duration: "7s",
      size: "1.1rem",
    },
    {
      id: "p17",
      emoji: "🌺",
      left: "95.5%",
      delay: "1.7s",
      duration: "8s",
      size: "1.4rem",
    },
  ];

  return (
    <>
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            fontSize: p.size,
            top: "-30px",
          }}
          aria-hidden="true"
        >
          {p.emoji}
        </span>
      ))}
    </>
  );
}

// ─── Curtain Component ───────────────────────────────────────────────────────
function Curtain({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 3800);
    return () => clearTimeout(timer);
  }, [onDone]);

  const curtainBg = `
    linear-gradient(180deg, 
      oklch(0.28 0.1 22) 0%,
      oklch(0.38 0.16 20) 20%,
      oklch(0.42 0.18 22) 50%,
      oklch(0.38 0.16 20) 80%,
      oklch(0.28 0.1 22) 100%
    )
  `;

  const foldLines = [15, 28, 41, 54, 67, 80];

  return (
    <div
      className="curtain-container fixed inset-0 z-50 flex"
      style={{ pointerEvents: "all" }}
    >
      {/* Left Curtain */}
      <div
        className="curtain-left relative flex-1 overflow-hidden"
        style={{ background: curtainBg }}
      >
        {/* Gold top border */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "6px",
            background:
              "linear-gradient(90deg, oklch(0.62 0.12 65), oklch(0.92 0.18 80), oklch(0.78 0.14 75), oklch(0.92 0.18 80), oklch(0.62 0.12 65))",
          }}
        />
        {/* Gold right border */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            width: "8px",
            background:
              "linear-gradient(180deg, oklch(0.62 0.12 65), oklch(0.92 0.18 80), oklch(0.78 0.14 75), oklch(0.62 0.12 65))",
          }}
        />
        {/* Fold lines */}
        {foldLines.map((pos) => (
          <div
            key={`fold-left-${pos}`}
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: `${pos}%`,
              width: "1px",
              background:
                "linear-gradient(180deg, transparent, oklch(0.52 0.14 20 / 0.4), oklch(0.52 0.14 20 / 0.6), oklch(0.52 0.14 20 / 0.4), transparent)",
            }}
          />
        ))}
        {/* Tassel */}
        <div
          style={{
            position: "absolute",
            right: "12px",
            top: "40%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "2px",
          }}
        >
          <div
            style={{
              width: "12px",
              height: "40px",
              background:
                "linear-gradient(180deg, oklch(0.78 0.14 75), oklch(0.62 0.12 65))",
              borderRadius: "2px",
            }}
          />
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "50%",
              background: "oklch(0.78 0.14 75)",
              border: "2px solid oklch(0.92 0.18 80)",
            }}
          />
          <div
            key="tl0"
            style={{
              width: "1.5px",
              height: "20px",
              background: "oklch(0.78 0.14 75)",
              transformOrigin: "top",
              transform: "rotate(-28deg)",
              position: "relative",
              top: undefined,
              marginLeft: "-8.75px",
            }}
          />
          <div
            key="tl1"
            style={{
              width: "1.5px",
              height: "25px",
              background: "oklch(0.78 0.14 75)",
              transformOrigin: "top",
              transform: "rotate(-20deg)",
              position: "absolute",
              top: "64px",
              marginLeft: "-6.25px",
            }}
          />
          <div
            key="tl2"
            style={{
              width: "1.5px",
              height: "20px",
              background: "oklch(0.78 0.14 75)",
              transformOrigin: "top",
              transform: "rotate(-12deg)",
              position: "absolute",
              top: "64px",
              marginLeft: "-3.75px",
            }}
          />
          <div
            key="tl3"
            style={{
              width: "1.5px",
              height: "25px",
              background: "oklch(0.78 0.14 75)",
              transformOrigin: "top",
              transform: "rotate(-4deg)",
              position: "absolute",
              top: "64px",
              marginLeft: "-1.25px",
            }}
          />
          <div
            key="tl4"
            style={{
              width: "1.5px",
              height: "20px",
              background: "oklch(0.78 0.14 75)",
              transformOrigin: "top",
              transform: "rotate(4deg)",
              position: "absolute",
              top: "64px",
              marginLeft: "1.25px",
            }}
          />
          <div
            key="tl5"
            style={{
              width: "1.5px",
              height: "25px",
              background: "oklch(0.78 0.14 75)",
              transformOrigin: "top",
              transform: "rotate(12deg)",
              position: "absolute",
              top: "64px",
              marginLeft: "3.75px",
            }}
          />
          <div
            key="tl6"
            style={{
              width: "1.5px",
              height: "20px",
              background: "oklch(0.78 0.14 75)",
              transformOrigin: "top",
              transform: "rotate(20deg)",
              position: "absolute",
              top: "64px",
              marginLeft: "6.25px",
            }}
          />
          <div
            key="tl7"
            style={{
              width: "1.5px",
              height: "25px",
              background: "oklch(0.78 0.14 75)",
              transformOrigin: "top",
              transform: "rotate(28deg)",
              position: "absolute",
              top: "64px",
              marginLeft: "8.75px",
            }}
          />
        </div>
        {/* Mandala on curtain */}
        <div
          style={{
            position: "absolute",
            bottom: "10%",
            left: "20%",
            opacity: 0.2,
          }}
        >
          <MandalaSVG size={160} opacity={1} />
        </div>
      </div>

      {/* Right Curtain */}
      <div
        className="curtain-right relative flex-1 overflow-hidden"
        style={{ background: curtainBg }}
      >
        {/* Gold top border */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "6px",
            background:
              "linear-gradient(90deg, oklch(0.62 0.12 65), oklch(0.92 0.18 80), oklch(0.78 0.14 75), oklch(0.92 0.18 80), oklch(0.62 0.12 65))",
          }}
        />
        {/* Gold left border */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            bottom: 0,
            width: "8px",
            background:
              "linear-gradient(180deg, oklch(0.62 0.12 65), oklch(0.92 0.18 80), oklch(0.78 0.14 75), oklch(0.62 0.12 65))",
          }}
        />
        {/* Fold lines */}
        {foldLines.map((pos) => (
          <div
            key={`fold-right-${pos}`}
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: `${pos}%`,
              width: "1px",
              background:
                "linear-gradient(180deg, transparent, oklch(0.52 0.14 20 / 0.4), oklch(0.52 0.14 20 / 0.6), oklch(0.52 0.14 20 / 0.4), transparent)",
            }}
          />
        ))}
        {/* Tassel */}
        <div
          style={{
            position: "absolute",
            left: "12px",
            top: "40%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "2px",
          }}
        >
          <div
            style={{
              width: "12px",
              height: "40px",
              background:
                "linear-gradient(180deg, oklch(0.78 0.14 75), oklch(0.62 0.12 65))",
              borderRadius: "2px",
            }}
          />
          <div
            style={{
              width: "20px",
              height: "20px",
              borderRadius: "50%",
              background: "oklch(0.78 0.14 75)",
              border: "2px solid oklch(0.92 0.18 80)",
            }}
          />
          <div
            key="tr0"
            style={{
              width: "1.5px",
              height: "20px",
              background: "oklch(0.78 0.14 75)",
              transformOrigin: "top",
              transform: "rotate(-28deg)",
              position: "relative",
              top: undefined,
              marginLeft: "-8.75px",
            }}
          />
          <div
            key="tr1"
            style={{
              width: "1.5px",
              height: "25px",
              background: "oklch(0.78 0.14 75)",
              transformOrigin: "top",
              transform: "rotate(-20deg)",
              position: "absolute",
              top: "64px",
              marginLeft: "-6.25px",
            }}
          />
          <div
            key="tr2"
            style={{
              width: "1.5px",
              height: "20px",
              background: "oklch(0.78 0.14 75)",
              transformOrigin: "top",
              transform: "rotate(-12deg)",
              position: "absolute",
              top: "64px",
              marginLeft: "-3.75px",
            }}
          />
          <div
            key="tr3"
            style={{
              width: "1.5px",
              height: "25px",
              background: "oklch(0.78 0.14 75)",
              transformOrigin: "top",
              transform: "rotate(-4deg)",
              position: "absolute",
              top: "64px",
              marginLeft: "-1.25px",
            }}
          />
          <div
            key="tr4"
            style={{
              width: "1.5px",
              height: "20px",
              background: "oklch(0.78 0.14 75)",
              transformOrigin: "top",
              transform: "rotate(4deg)",
              position: "absolute",
              top: "64px",
              marginLeft: "1.25px",
            }}
          />
          <div
            key="tr5"
            style={{
              width: "1.5px",
              height: "25px",
              background: "oklch(0.78 0.14 75)",
              transformOrigin: "top",
              transform: "rotate(12deg)",
              position: "absolute",
              top: "64px",
              marginLeft: "3.75px",
            }}
          />
          <div
            key="tr6"
            style={{
              width: "1.5px",
              height: "20px",
              background: "oklch(0.78 0.14 75)",
              transformOrigin: "top",
              transform: "rotate(20deg)",
              position: "absolute",
              top: "64px",
              marginLeft: "6.25px",
            }}
          />
          <div
            key="tr7"
            style={{
              width: "1.5px",
              height: "25px",
              background: "oklch(0.78 0.14 75)",
              transformOrigin: "top",
              transform: "rotate(28deg)",
              position: "absolute",
              top: "64px",
              marginLeft: "8.75px",
            }}
          />
        </div>
        {/* Mandala on curtain */}
        <div
          style={{
            position: "absolute",
            bottom: "10%",
            right: "20%",
            opacity: 0.2,
          }}
        >
          <MandalaSVG size={160} opacity={1} />
        </div>
      </div>

      {/* Center text on curtain */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            textAlign: "center",
            animation: "fadeOut 1s ease forwards",
            animationDelay: "1.8s",
          }}
        >
          <p
            style={{
              fontFamily: "Parisienne, cursive",
              fontSize: "clamp(2rem, 6vw, 4rem)",
              color: "oklch(0.92 0.18 80)",
              textShadow: "0 0 30px oklch(0.78 0.14 75 / 0.8)",
              letterSpacing: "0.05em",
              marginBottom: "0.5rem",
            }}
          >
            Anvit & Nainsi
          </p>
          <p
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
              color: "oklch(0.88 0.12 78)",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            — A Wedding to Remember —
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeOut {
          0% { opacity: 1; }
          100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}

// ─── Scroll Reveal Hook ──────────────────────────────────────────────────────
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" },
    );

    for (const el of document.querySelectorAll(
      ".reveal-on-scroll, .reveal-left, .reveal-right",
    )) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);
}

// ─── Wedding Events ──────────────────────────────────────────────────────────
const EVENTS = [
  {
    emoji: "🌿",
    name: "Mehendi Night",
    date: "19th April 2026",
    time: "Evening",
    desc: "Art painted in love on hands and hearts",
  },
  {
    emoji: "💛",
    name: "Haldi Ceremony",
    date: "20th April 2026",
    time: "Morning",
    desc: "Blessings with turmeric — a golden start",
  },
  {
    emoji: "🎶",
    name: "Sangeet Celebration",
    date: "20th April 2026",
    time: "Evening",
    desc: "Music, dance, and joy fill the evening",
  },
  {
    emoji: "🔥",
    name: "Wedding Ceremony",
    date: "21st April 2026",
    time: "5:00 PM",
    desc: "Seven sacred vows bind two souls forever",
  },
];

// ─── Main App ────────────────────────────────────────────────────────────────
export default function App() {
  const [curtainDone, setCurtainDone] = useState(false);

  // Countdown to wedding: 21 April 2026, 5:00 PM IST (UTC+5:30)
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    done: false,
  });
  useEffect(() => {
    const target = new Date("2026-04-21T11:30:00Z");
    const tick = () => {
      const now = new Date();
      const diff = target.getTime() - now.getTime();
      if (diff <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0, done: true });
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
      );
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setCountdown({ days, hours, minutes, seconds, done: false });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useScrollReveal();

  // Re-trigger scroll reveal after curtain done
  const mainRef = useRef<HTMLDivElement>(null);

  return (
    <div
      style={{
        background: "oklch(0.16 0.06 22)",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      {/* Falling Petals — always present */}
      {curtainDone && <FallingPetals />}

      {/* Curtain Overlay */}
      {!curtainDone && <Curtain onDone={() => setCurtainDone(true)} />}

      <main ref={mainRef}>
        {/* ── HERO SECTION ─────────────────────────────────────────── */}
        <section
          id="hero"
          style={{
            minHeight: "100vh",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "4rem 1.5rem",
            overflow: "hidden",
            background: `
              radial-gradient(ellipse 80% 60% at 50% 40%, oklch(0.35 0.14 22 / 0.8) 0%, transparent 70%),
              radial-gradient(ellipse 60% 40% at 20% 80%, oklch(0.28 0.1 25 / 0.5) 0%, transparent 60%),
              radial-gradient(ellipse 60% 40% at 80% 80%, oklch(0.28 0.1 25 / 0.5) 0%, transparent 60%),
              oklch(0.14 0.05 20)
            `,
          }}
        >
          {/* Mandala bg */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
            }}
          >
            <MandalaSVG size={600} opacity={0.12} />
          </div>
          <div
            style={{
              position: "absolute",
              top: "5%",
              left: "5%",
              opacity: 0.6,
            }}
          >
            <FloralCorner />
          </div>
          <div
            style={{
              position: "absolute",
              top: "5%",
              right: "5%",
              opacity: 0.6,
            }}
          >
            <FloralCorner flip />
          </div>
          <div
            style={{
              position: "absolute",
              top: "1rem",
              left: "50%",
              transform: "translateX(-50%)",
              opacity: 0.65,
              display: "flex",
              gap: "0",
            }}
          >
            <FloralCorner />
            <FloralCorner flip />
          </div>
          <div
            style={{
              position: "absolute",
              bottom: "5%",
              left: "5%",
              opacity: 0.6,
              transform: "scale(1,-1)",
            }}
          >
            <FloralCorner />
          </div>
          <div
            style={{
              position: "absolute",
              bottom: "5%",
              right: "5%",
              opacity: 0.6,
              transform: "scale(-1,-1)",
            }}
          >
            <FloralCorner />
          </div>

          {/* Gold border frame */}
          <div
            style={{
              position: "absolute",
              inset: "clamp(0.75rem, 3vw, 2rem)",
              border: "1px solid oklch(0.78 0.14 75 / 0.3)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: "2.5rem",
              border: "1px solid oklch(0.78 0.14 75 / 0.15)",
              pointerEvents: "none",
            }}
          />

          {/* Content */}
          <div
            style={{
              position: "relative",
              zIndex: 2,
              textAlign: "center",
              maxWidth: "900px",
            }}
          >
            {/* Sanskrit/Hindi greeting */}
            <p
              className="reveal-on-scroll"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "oklch(0.78 0.14 75)",
                marginBottom: "1.5rem",
              }}
            >
              ॥ शुभ विवाह ॥
            </p>

            {/* With the blessings of... */}
            <p
              className="reveal-on-scroll"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontStyle: "italic",
                fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
                color: "oklch(0.82 0.08 70)",
                marginBottom: "2rem",
                transitionDelay: "0.1s",
              }}
            >
              With the blessings of God & our families
            </p>

            {/* Names */}
            <div
              className="reveal-on-scroll"
              style={{ transitionDelay: "0.2s" }}
            >
              <h1
                style={{
                  fontFamily: "Parisienne, cursive",
                  fontSize: "clamp(3rem, 10vw, 6.5rem)",
                  lineHeight: 1.1,
                  marginBottom: "0",
                  color: "oklch(0.88 0.16 78)",
                }}
                className="gold-shimmer"
              >
                Anvit
              </h1>
              <p
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "clamp(1.2rem, 3vw, 2rem)",
                  color: "oklch(0.78 0.14 75)",
                  letterSpacing: "0.4em",
                  textTransform: "uppercase",
                  margin: "0.5rem 0",
                }}
              >
                weds
              </p>
              <h1
                style={{
                  fontFamily: "Parisienne, cursive",
                  fontSize: "clamp(3rem, 10vw, 6.5rem)",
                  lineHeight: 1.1,
                  color: "oklch(0.88 0.16 78)",
                }}
                className="gold-shimmer"
              >
                Nainsi
              </h1>
            </div>

            {/* Quote */}
            <div
              className="reveal-on-scroll"
              style={{
                transitionDelay: "0.4s",
                margin: "2rem auto",
                maxWidth: "600px",
              }}
            >
              <p
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontStyle: "italic",
                  fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
                  color: "oklch(0.88 0.08 75)",
                  lineHeight: 1.7,
                  padding: "1.5rem 2rem",
                  borderLeft: "3px solid oklch(0.78 0.14 75 / 0.6)",
                  borderRight: "3px solid oklch(0.78 0.14 75 / 0.6)",
                  background: "oklch(0.78 0.14 75 / 0.06)",
                  borderRadius: "4px",
                }}
              >
                ❝ Two souls, one heart —<br />
                beginning a journey blessed
                <br />
                by love and tradition ❞
              </p>
            </div>

            {/* Caricature */}
            <div
              className="reveal-on-scroll"
              style={{
                transitionDelay: "0.5s",
                display: "flex",
                justifyContent: "center",
                marginTop: "1rem",
              }}
            >
              <div
                style={{
                  position: "relative",
                  display: "inline-block",
                  filter: "drop-shadow(0 10px 40px oklch(0.42 0.18 22 / 0.6))",
                }}
              >
                <img
                  src="/assets/generated/couple-caricature-transparent.dim_600x700.png"
                  alt="Anvit and Nainsi caricature"
                  style={{
                    width: "clamp(220px, 45vw, 380px)",
                    height: "auto",
                    filter: "drop-shadow(0 0 20px oklch(0.78 0.14 75 / 0.3))",
                  }}
                />
              </div>
            </div>

            {/* Scroll hint */}
            <div
              className="reveal-on-scroll"
              style={{ transitionDelay: "0.7s", marginTop: "2rem" }}
            >
              <p
                style={{
                  color: "oklch(0.78 0.14 75 / 0.7)",
                  fontFamily: "Cormorant Garamond, serif",
                  letterSpacing: "0.2em",
                  fontSize: "0.85rem",
                }}
              >
                ↓ SCROLL TO EXPLORE ↓
              </p>
            </div>
          </div>
        </section>

        {/* ── WEDDING DATE SECTION ──────────────────────────────────── */}
        <section
          id="date"
          style={{
            padding: "6rem 1.5rem",
            position: "relative",
            textAlign: "center",
            background: `
              linear-gradient(180deg, oklch(0.14 0.05 20) 0%, oklch(0.20 0.08 25) 50%, oklch(0.14 0.05 20) 100%)
            `,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "2px",
              background:
                "linear-gradient(90deg, transparent, oklch(0.78 0.14 75), transparent)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "2px",
              background:
                "linear-gradient(90deg, transparent, oklch(0.78 0.14 75), transparent)",
            }}
          />

          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            <p
              className="reveal-on-scroll"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
                letterSpacing: "0.4em",
                textTransform: "uppercase",
                color: "oklch(0.78 0.14 75)",
                marginBottom: "1rem",
              }}
            >
              Save the Date
            </p>

            <h2
              className="reveal-on-scroll"
              style={{
                fontFamily: "Playfair Display, serif",
                fontSize: "clamp(2.5rem, 7vw, 5rem)",
                fontWeight: 700,
                color: "oklch(0.97 0.02 85)",
                lineHeight: 1.1,
                marginBottom: "0.5rem",
                transitionDelay: "0.15s",
              }}
            >
              21
              <sup style={{ fontSize: "0.5em", color: "oklch(0.78 0.14 75)" }}>
                st
              </sup>{" "}
              April
            </h2>
            <h2
              className="reveal-on-scroll"
              style={{
                fontFamily: "Playfair Display, serif",
                fontSize: "clamp(2.5rem, 7vw, 5rem)",
                fontWeight: 700,
                color: "oklch(0.78 0.14 75)",
                lineHeight: 1.1,
                marginBottom: "2rem",
                transitionDelay: "0.25s",
              }}
            >
              2026
            </h2>

            <GoldDivider />

            {/* Day Timeline */}
            <div
              className="reveal-on-scroll"
              style={{
                transitionDelay: "0.35s",
                marginTop: "3rem",
              }}
            >
              <p
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "oklch(0.78 0.14 75)",
                  marginBottom: "2.5rem",
                }}
              >
                The Celebration Timeline
              </p>

              {/* Timeline */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0",
                  maxWidth: "500px",
                  margin: "0 auto",
                  position: "relative",
                }}
              >
                {/* Vertical line */}
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "20px",
                    bottom: "20px",
                    width: "1px",
                    background:
                      "linear-gradient(180deg, transparent, oklch(0.78 0.14 75 / 0.6), oklch(0.78 0.14 75 / 0.6), transparent)",
                    transform: "translateX(-50%)",
                  }}
                />
                {[
                  {
                    time: "Evening",
                    label: "Mehendi",
                    day: "Apr 19",
                    even: true,
                  },
                  {
                    time: "Morning",
                    label: "Haldi",
                    day: "Apr 20",
                    even: false,
                  },
                  {
                    time: "Evening",
                    label: "Sangeet",
                    day: "Apr 20",
                    even: true,
                  },
                  {
                    time: "Muhurat",
                    label: "Wedding",
                    day: "Apr 21",
                    even: false,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                      padding: "0.75rem 0",
                      flexDirection: item.even ? "row" : "row-reverse",
                    }}
                  >
                    <div
                      style={{
                        flex: 1,
                        textAlign: item.even ? "right" : "left",
                      }}
                    >
                      <p
                        style={{
                          fontFamily: "Playfair Display, serif",
                          fontSize: "1rem",
                          color: "oklch(0.92 0.16 78)",
                          fontWeight: 600,
                        }}
                      >
                        {item.label}
                      </p>
                      <p
                        style={{
                          fontFamily: "Lato, sans-serif",
                          fontSize: "0.8rem",
                          color: "oklch(0.72 0.08 70)",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {item.day}
                      </p>
                    </div>
                    {/* Dot */}
                    <div
                      style={{
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        background: "oklch(0.78 0.14 75)",
                        border: "2px solid oklch(0.92 0.18 80)",
                        flexShrink: 0,
                        zIndex: 1,
                        boxShadow: "0 0 8px oklch(0.78 0.14 75 / 0.6)",
                      }}
                    />
                    <div
                      style={{
                        flex: 1,
                        textAlign: item.even ? "left" : "right",
                      }}
                    >
                      <p
                        style={{
                          fontFamily: "Lato, sans-serif",
                          fontSize: "0.85rem",
                          color: "oklch(0.78 0.14 75)",
                          fontWeight: 700,
                          letterSpacing: "0.05em",
                        }}
                      >
                        {item.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FUNCTIONS SECTION ─────────────────────────────────────── */}
        <section
          id="events"
          style={{
            padding: "6rem 1.5rem",
            position: "relative",
            background: `
              radial-gradient(ellipse 100% 80% at 50% 50%, oklch(0.22 0.08 28 / 0.8) 0%, oklch(0.14 0.05 20) 100%)
            `,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "50%",
              transform: "translateX(-50%) translateY(-50%)",
              opacity: 0.08,
            }}
          >
            <MandalaSVG size={300} opacity={1} />
          </div>

          <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <p
              className="reveal-on-scroll"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
                letterSpacing: "0.4em",
                textTransform: "uppercase",
                color: "oklch(0.78 0.14 75)",
                textAlign: "center",
                marginBottom: "0.5rem",
              }}
            >
              Wedding Functions
            </p>
            <h2
              className="reveal-on-scroll"
              style={{
                fontFamily: "Playfair Display, serif",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontWeight: 700,
                textAlign: "center",
                color: "oklch(0.97 0.02 85)",
                marginBottom: "0.5rem",
                transitionDelay: "0.1s",
              }}
            >
              Celebrations Await
            </h2>

            <GoldDivider />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "1.5rem",
                marginTop: "3rem",
              }}
            >
              {EVENTS.map((event, eventIdx) => (
                <div
                  key={event.name}
                  className="reveal-on-scroll gold-border-thick"
                  data-ocid={`events.item.${eventIdx + 1}`}
                  style={{
                    padding: "2rem",
                    borderRadius: "8px",
                    background: `
                      linear-gradient(135deg, oklch(0.26 0.09 25 / 0.9) 0%, oklch(0.20 0.07 22 / 0.9) 100%)
                    `,
                    position: "relative",
                    overflow: "hidden",
                    transitionDelay: `${EVENTS.indexOf(event) * 0.1}s`,
                  }}
                >
                  {/* Subtle mandala bg */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "-20px",
                      right: "-20px",
                      opacity: 0.06,
                    }}
                  >
                    <MandalaSVG size={120} opacity={1} />
                  </div>

                  <div style={{ position: "relative", zIndex: 1 }}>
                    <div
                      style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}
                    >
                      {event.emoji}
                    </div>
                    <h3
                      style={{
                        fontFamily: "Playfair Display, serif",
                        fontSize: "1.3rem",
                        fontWeight: 700,
                        color: "oklch(0.92 0.16 78)",
                        marginBottom: "0.5rem",
                      }}
                    >
                      {event.name}
                    </h3>
                    <p
                      style={{
                        fontFamily: "Cormorant Garamond, serif",
                        fontStyle: "italic",
                        fontSize: "0.95rem",
                        color: "oklch(0.75 0.06 65)",
                        marginBottom: "1rem",
                        lineHeight: 1.5,
                      }}
                    >
                      {event.desc}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        gap: "0.5rem",
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          padding: "0.25rem 0.75rem",
                          background: "oklch(0.78 0.14 75 / 0.15)",
                          border: "1px solid oklch(0.78 0.14 75 / 0.4)",
                          borderRadius: "100px",
                          fontSize: "0.8rem",
                          color: "oklch(0.88 0.14 78)",
                          fontFamily: "Lato, sans-serif",
                          fontWeight: 700,
                          letterSpacing: "0.05em",
                        }}
                      >
                        📅 {event.date}
                      </span>
                      <span
                        style={{
                          padding: "0.25rem 0.75rem",
                          background: "oklch(0.42 0.18 22 / 0.2)",
                          border: "1px solid oklch(0.52 0.16 22 / 0.5)",
                          borderRadius: "100px",
                          fontSize: "0.8rem",
                          color: "oklch(0.88 0.08 70)",
                          fontFamily: "Lato, sans-serif",
                          fontWeight: 700,
                        }}
                      >
                        ⏰ {event.time}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── VENUE SECTION ─────────────────────────────────────────── */}
        <section
          id="venue"
          style={{
            padding: "6rem 1.5rem",
            textAlign: "center",
            position: "relative",
            background: `
              linear-gradient(180deg, oklch(0.14 0.05 20) 0%, oklch(0.20 0.08 25) 50%, oklch(0.14 0.05 20) 100%)
            `,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "2px",
              background:
                "linear-gradient(90deg, transparent, oklch(0.78 0.14 75), transparent)",
            }}
          />

          <div style={{ maxWidth: "700px", margin: "0 auto" }}>
            <p
              className="reveal-on-scroll"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
                letterSpacing: "0.4em",
                textTransform: "uppercase",
                color: "oklch(0.78 0.14 75)",
                marginBottom: "1rem",
              }}
            >
              Where the Magic Happens
            </p>

            {/* Map pin with Indian motif */}
            <div
              className="reveal-on-scroll"
              style={{
                transitionDelay: "0.1s",
                marginBottom: "1.5rem",
                fontSize: "3rem",
              }}
            >
              <span
                style={{
                  filter: "drop-shadow(0 0 10px oklch(0.78 0.14 75 / 0.5))",
                }}
              >
                📍
              </span>
            </div>

            <h2
              className="reveal-on-scroll"
              style={{
                fontFamily: "Playfair Display, serif",
                fontSize: "clamp(2rem, 5vw, 3rem)",
                fontWeight: 700,
                color: "oklch(0.97 0.02 85)",
                marginBottom: "0.5rem",
                transitionDelay: "0.2s",
              }}
            >
              Kachnar Club and Resort
            </h2>

            <p
              className="reveal-on-scroll"
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
                color: "oklch(0.78 0.1 70)",
                marginBottom: "2.5rem",
                transitionDelay: "0.3s",
                lineHeight: 1.7,
              }}
            >
              Jabalpur, Madhya Pradesh
            </p>

            {/* Ornate venue card */}
            <div
              className="reveal-on-scroll gold-border-thick"
              style={{
                transitionDelay: "0.4s",
                padding: "2.5rem",
                borderRadius: "8px",
                background: "oklch(0.20 0.07 25 / 0.8)",
                marginBottom: "2.5rem",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "-30px",
                  left: "-30px",
                  opacity: 0.07,
                }}
              >
                <MandalaSVG size={200} opacity={1} />
              </div>
              <div
                style={{
                  position: "absolute",
                  bottom: "-30px",
                  right: "-30px",
                  opacity: 0.07,
                }}
              >
                <MandalaSVG size={200} opacity={1} />
              </div>

              <div style={{ position: "relative", zIndex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-around",
                    flexWrap: "wrap",
                    gap: "1.5rem",
                  }}
                >
                  {[
                    {
                      icon: "🗓️",
                      label: "Wedding Date",
                      value: "21st April 2026",
                    },
                    { icon: "⏰", label: "Ceremony Begins", value: "5:00 PM" },
                    { icon: "🎺", label: "Baraat", value: "7:00 PM" },
                  ].map((info) => (
                    <div key={info.label} style={{ textAlign: "center" }}>
                      <div
                        style={{ fontSize: "1.8rem", marginBottom: "0.4rem" }}
                      >
                        {info.icon}
                      </div>
                      <p
                        style={{
                          fontFamily: "Lato, sans-serif",
                          fontSize: "0.75rem",
                          letterSpacing: "0.15em",
                          textTransform: "uppercase",
                          color: "oklch(0.78 0.14 75)",
                          marginBottom: "0.25rem",
                        }}
                      >
                        {info.label}
                      </p>
                      <p
                        style={{
                          fontFamily: "Playfair Display, serif",
                          fontSize: "1rem",
                          color: "oklch(0.97 0.02 85)",
                          fontWeight: 600,
                        }}
                      >
                        {info.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Countdown Timer */}
            <div
              className="reveal-on-scroll"
              style={{
                transitionDelay: "0.45s",
                textAlign: "center",
                marginBottom: "2.5rem",
              }}
            >
              <p
                style={{
                  fontFamily: "Cinzel Decorative, serif",
                  fontSize: "0.85rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "oklch(0.78 0.14 75)",
                  marginBottom: "1.25rem",
                  opacity: 0.9,
                }}
              >
                Days Until the Wedding
              </p>
              {countdown.done ? (
                <p
                  style={{
                    fontFamily: "Cinzel Decorative, serif",
                    fontSize: "1.6rem",
                    color: "oklch(0.88 0.16 78)",
                    letterSpacing: "0.1em",
                  }}
                >
                  🌸 Today is the day! 🌸
                </p>
              ) : (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "1rem",
                    flexWrap: "wrap",
                  }}
                >
                  {[
                    { value: countdown.days, label: "Days" },
                    { value: countdown.hours, label: "Hours" },
                    { value: countdown.minutes, label: "Minutes" },
                    { value: countdown.seconds, label: "Seconds" },
                  ].map(({ value, label }) => (
                    <div
                      key={label}
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.22 0.08 22) 0%, oklch(0.18 0.06 22) 100%)",
                        border: "1px solid oklch(0.78 0.14 75 / 0.5)",
                        borderRadius: "6px",
                        padding: "1rem 1.25rem",
                        minWidth: "80px",
                        boxShadow:
                          "0 4px 16px oklch(0.78 0.14 75 / 0.15), inset 0 1px 0 oklch(0.78 0.14 75 / 0.1)",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "Cinzel Decorative, serif",
                          fontSize: "2.2rem",
                          fontWeight: 700,
                          color: "oklch(0.88 0.16 78)",
                          lineHeight: 1,
                          marginBottom: "0.4rem",
                          textShadow: "0 0 20px oklch(0.78 0.14 75 / 0.5)",
                        }}
                      >
                        {String(value).padStart(2, "0")}
                      </div>
                      <div
                        style={{
                          fontFamily: "Lato, sans-serif",
                          fontSize: "0.65rem",
                          letterSpacing: "0.15em",
                          textTransform: "uppercase",
                          color: "oklch(0.78 0.14 75 / 0.8)",
                        }}
                      >
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Directions button */}
            <div
              className="reveal-on-scroll"
              style={{ transitionDelay: "0.5s" }}
            >
              <a
                href="https://maps.google.com/?q=Kachnar+Club+and+Resort+Jabalpur+Madhya+Pradesh"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="venue.primary_button"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  padding: "1rem 2.5rem",
                  background:
                    "linear-gradient(135deg, oklch(0.78 0.14 75) 0%, oklch(0.68 0.14 70) 50%, oklch(0.82 0.16 78) 100%)",
                  color: "oklch(0.15 0.04 30)",
                  borderRadius: "4px",
                  fontFamily: "Lato, sans-serif",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  boxShadow:
                    "0 4px 20px oklch(0.78 0.14 75 / 0.4), 0 0 40px oklch(0.42 0.18 22 / 0.3)",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.transform =
                    "translateY(-2px) scale(1.02)";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    "0 8px 30px oklch(0.78 0.14 75 / 0.5), 0 0 50px oklch(0.42 0.18 22 / 0.4)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.transform =
                    "none";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    "0 4px 20px oklch(0.78 0.14 75 / 0.4), 0 0 40px oklch(0.42 0.18 22 / 0.3)";
                }}
              >
                <span>🗺️</span>
                Get Directions
              </a>
            </div>
          </div>
        </section>

        {/* ── QUOTES & CONTACT ───────────────────────────────────────── */}
        <section
          style={{
            background:
              "linear-gradient(180deg, oklch(0.12 0.04 22) 0%, oklch(0.15 0.05 25) 100%)",
            padding: "clamp(3rem, 8vw, 6rem) clamp(1rem, 5vw, 4rem)",
            textAlign: "center",
            position: "relative",
          }}
        >
          <GoldDivider />
          <div style={{ marginTop: "3rem", marginBottom: "3rem" }}>
            <h2
              style={{
                fontFamily: "Cinzel Decorative, serif",
                fontSize: "clamp(1.2rem, 3vw, 1.8rem)",
                color: "oklch(0.88 0.16 78)",
                letterSpacing: "0.2em",
                marginBottom: "3rem",
              }}
            >
              Words of Blessings
            </h2>

            {[
              {
                quote:
                  "A successful marriage requires falling in love many times, always with the same person.",
                author: "— Mignon McLaughlin",
              },
              {
                quote: "The best thing to hold onto in life is each other.",
                author: "— Audrey Hepburn",
              },
              {
                quote:
                  "Whatever our souls are made of, his and hers are the same.",
                author: "— Emily Brontë",
              },
            ].map(({ quote, author }, i) => (
              <div
                key={quote}
                className="reveal-on-scroll"
                style={{
                  transitionDelay: `${i * 0.15}s`,
                  maxWidth: "650px",
                  margin: "0 auto 2.5rem",
                  padding: "2rem",
                  background: "oklch(0.78 0.14 75 / 0.06)",
                  border: "1px solid oklch(0.78 0.14 75 / 0.2)",
                  borderRadius: "6px",
                }}
              >
                <p
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    fontStyle: "italic",
                    fontSize: "clamp(1rem, 2.2vw, 1.3rem)",
                    color: "oklch(0.88 0.08 75)",
                    lineHeight: 1.8,
                    marginBottom: "0.75rem",
                  }}
                >
                  ❝ {quote} ❞
                </p>
                <p
                  style={{
                    fontFamily: "Lato, sans-serif",
                    fontSize: "0.85rem",
                    letterSpacing: "0.12em",
                    color: "oklch(0.72 0.1 70)",
                  }}
                >
                  {author}
                </p>
              </div>
            ))}
          </div>

          <GoldDivider />

          {/* Contact */}
          <div
            className="reveal-on-scroll"
            style={{
              marginTop: "3rem",
              padding: "2rem",
              maxWidth: "500px",
              margin: "3rem auto 0",
              background: "oklch(0.78 0.14 75 / 0.06)",
              border: "1px solid oklch(0.78 0.14 75 / 0.2)",
              borderRadius: "6px",
            }}
          >
            <h3
              style={{
                fontFamily: "Cinzel Decorative, serif",
                fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
                color: "oklch(0.88 0.16 78)",
                letterSpacing: "0.2em",
                marginBottom: "1rem",
              }}
            >
              For Queries
            </h3>
            <p
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(1rem, 2vw, 1.2rem)",
                color: "oklch(0.85 0.08 75)",
                marginBottom: "0.5rem",
              }}
            >
              Feel free to reach out to us
            </p>
            <a
              href="tel:+918109944070"
              style={{
                fontFamily: "Lato, sans-serif",
                fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
                fontWeight: 700,
                color: "oklch(0.88 0.16 78)",
                textDecoration: "none",
                letterSpacing: "0.1em",
                display: "inline-block",
                marginTop: "0.5rem",
              }}
            >
              📞 +91 8109944070
            </a>
          </div>
        </section>

        {/* ── FOOTER ───────────────────────────────────────────────── */}
        <footer
          style={{
            padding: "4rem 1.5rem 2rem",
            textAlign: "center",
            position: "relative",
            background: "oklch(0.12 0.05 20)",
          }}
        >
          {/* Floral border top */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "6px",
              background:
                "linear-gradient(90deg, transparent, oklch(0.78 0.14 75 / 0.5), oklch(0.92 0.18 80), oklch(0.78 0.14 75), oklch(0.92 0.18 80), oklch(0.78 0.14 75 / 0.5), transparent)",
            }}
          />
          <div style={{ marginBottom: "0.5rem", fontSize: "1.5rem" }}>
            🌸 💛 🌸
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "1.5rem",
              flexWrap: "wrap",
              marginBottom: "2rem",
            }}
          >
            <FloralCorner />
            <div style={{ textAlign: "center" }}>
              <h3
                style={{
                  fontFamily: "Parisienne, cursive",
                  fontSize: "clamp(2rem, 5vw, 3rem)",
                  marginBottom: "0.5rem",
                }}
                className="gold-shimmer"
              >
                #AnvitWedNainsi
              </h3>
              <p
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontStyle: "italic",
                  fontSize: "1.1rem",
                  color: "oklch(0.75 0.08 70)",
                  letterSpacing: "0.15em",
                }}
              >
                With love & blessings — 2026
              </p>
            </div>
            <FloralCorner flip />
          </div>

          <GoldDivider />

          <p
            style={{
              fontFamily: "Lato, sans-serif",
              fontSize: "0.8rem",
              color: "oklch(0.55 0.06 60)",
              letterSpacing: "0.1em",
              marginTop: "1.5rem",
            }}
          >
            © {new Date().getFullYear()}. Built with{" "}
            <span style={{ color: "oklch(0.62 0.18 22)" }}>♥</span> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "oklch(0.72 0.1 65)", textDecoration: "none" }}
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}
