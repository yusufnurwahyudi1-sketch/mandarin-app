import { useState } from "react";
import { PHRASES } from "../data";
import SpeakButton from "./SpeakButton";

export default function Phrases() {
  const cats = [...new Set(PHRASES.map((p) => p.category))];
  const [cat, setCat] = useState(cats[0]);
  const filtered = PHRASES.filter((p) => p.category === cat);

  return (
    <div style={{ maxWidth: 680, margin: "0 auto" }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            style={{
              padding: "6px 16px",
              borderRadius: 20,
              background: cat === c ? "#c92929" : "transparent",
              border: `1.5px solid ${cat === c ? "#c92929" : "#d4af3750"}`,
              color: cat === c ? "#fff" : "#d4af37",
              cursor: "pointer",
              fontFamily: "inherit",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map((p, i) => (
          <div
            key={i}
            style={{
              background: "#111",
              border: "1.5px solid #2a2a2a",
              borderRadius: 16,
              padding: "18px 20px",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <SpeakButton text={p.zh} size={14} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 22, fontFamily: "'Noto Serif SC', serif", color: "#fff", marginBottom: 4 }}>{p.zh}</div>
              <div style={{ fontSize: 14, color: "#c92929", fontWeight: 600, marginBottom: 2 }}>{p.pinyin}</div>
              <div style={{ fontSize: 15, color: "#bbb" }}>{p.id}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
