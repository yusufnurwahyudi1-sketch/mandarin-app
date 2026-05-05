import { useState } from "react";
import { VOCABULARY } from "../data";
import SpeakButton from "./SpeakButton";

function btnStyle(bg, col) {
  return {
    background: bg,
    border: `1.5px solid ${col}40`,
    borderRadius: 10,
    padding: "9px 16px",
    color: col,
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 600,
    transition: "all .2s",
    fontFamily: "inherit",
  };
}

export default function Flashcards() {
  const [level, setLevel] = useState(1);
  const words = VOCABULARY.filter((w) => w.level === level);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(new Set());

  const word = words[index];
  const progress = (known.size / words.length) * 100;

  const next = () => {
    setFlipped(false);
    setTimeout(() => setIndex((i) => (i + 1) % words.length), 150);
  };
  const prev = () => {
    setFlipped(false);
    setTimeout(() => setIndex((i) => (i - 1 + words.length) % words.length), 150);
  };

  return (
    <div style={{ maxWidth: 580, margin: "0 auto" }}>
      {/* Level selector */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24, justifyContent: "center" }}>
        {[1, 2].map((l) => (
          <button
            key={l}
            onClick={() => { setLevel(l); setIndex(0); setFlipped(false); setKnown(new Set()); }}
            style={{
              padding: "8px 20px",
              borderRadius: 20,
              background: level === l ? "#c92929" : "transparent",
              border: `1.5px solid ${level === l ? "#c92929" : "#d4af3780"}`,
              color: level === l ? "#fff" : "#d4af37",
              cursor: "pointer",
              fontFamily: "inherit",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            HSK {l}
          </button>
        ))}
      </div>

      {/* Progress */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#888", marginBottom: 6 }}>
          <span>Kartu {index + 1} / {words.length}</span>
          <span>{known.size} dikuasai ✓</span>
        </div>
        <div style={{ background: "#2a2a2a", borderRadius: 4, height: 4 }}>
          <div style={{ width: `${progress}%`, height: "100%", background: "#c92929", borderRadius: 4, transition: "width .4s" }} />
        </div>
      </div>

      {/* Card */}
      <div
        onClick={() => setFlipped((f) => !f)}
        style={{
          background: flipped
            ? "linear-gradient(135deg, #1a0a0a 0%, #2d1010 100%)"
            : "linear-gradient(135deg, #0f0f0f 0%, #1e1e1e 100%)",
          border: "1.5px solid #d4af3730",
          borderRadius: 20,
          padding: "48px 32px",
          textAlign: "center",
          cursor: "pointer",
          minHeight: 240,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          transition: "background .3s",
          userSelect: "none",
          boxShadow: "0 8px 40px #00000060",
        }}
      >
        {!flipped ? (
          <>
            <div style={{ fontSize: 80, lineHeight: 1, fontFamily: "'Noto Serif SC', serif", color: "#fff" }}>{word.zh}</div>
            <div style={{ fontSize: 13, color: "#888", marginTop: 8 }}>Klik untuk melihat arti</div>
          </>
        ) : (
          <>
            <div style={{ fontSize: 60, lineHeight: 1, fontFamily: "'Noto Serif SC', serif", color: "#d4af37" }}>{word.zh}</div>
            <div style={{ fontSize: 22, color: "#c92929", fontWeight: 600 }}>{word.pinyin}</div>
            <div style={{ fontSize: 28, color: "#fff", fontWeight: 700 }}>{word.id}</div>
            <div style={{ fontSize: 14, color: "#888" }}>{word.en}</div>
          </>
        )}
      </div>

      {/* Controls */}
      <div style={{ display: "flex", gap: 12, marginTop: 20, alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}>
        <button onClick={prev} style={btnStyle("#2a2a2a", "#888")}>← Prev</button>
        <SpeakButton text={word.zh} size={18} />
        <button
          onClick={() => { setKnown((s) => new Set([...s, index])); next(); }}
          style={btnStyle("#1a3a1a", "#4caf50")}
        >✓ Tahu</button>
        <button
          onClick={next}
          style={btnStyle("#3a1a1a", "#f44336")}
        >✗ Ulangi</button>
        <button onClick={next} style={btnStyle("#2a2a2a", "#888")}>Next →</button>
      </div>
    </div>
  );
}
