import { useState } from "react";
import { VOCABULARY } from "../data";
import SpeakButton from "./SpeakButton";

export default function VocabList() {
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState(0);

  const filtered = VOCABULARY.filter(
    (w) =>
      (level === 0 || w.level === level) &&
      (w.zh.includes(search) ||
        w.pinyin.toLowerCase().includes(search.toLowerCase()) ||
        w.id.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ maxWidth: 700, margin: "0 auto" }}>
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari kosakata (hanzi, pinyin, atau Indonesia)..."
          style={{
            flex: 1,
            minWidth: 200,
            background: "#111",
            border: "1.5px solid #333",
            borderRadius: 10,
            padding: "10px 16px",
            color: "#fff",
            fontFamily: "inherit",
            fontSize: 14,
            outline: "none",
          }}
        />
        {[0, 1, 2].map((l) => (
          <button
            key={l}
            onClick={() => setLevel(l)}
            style={{
              padding: "8px 16px",
              borderRadius: 20,
              background: level === l ? "#c92929" : "transparent",
              border: `1.5px solid ${level === l ? "#c92929" : "#d4af3750"}`,
              color: level === l ? "#fff" : "#d4af37",
              cursor: "pointer",
              fontFamily: "inherit",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            {l === 0 ? "Semua" : `HSK ${l}`}
          </button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 10 }}>
        {filtered.map((w, i) => (
          <div
            key={i}
            style={{
              background: "#111",
              border: "1.5px solid #2a2a2a",
              borderRadius: 14,
              padding: "14px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 28, fontFamily: "'Noto Serif SC', serif", color: "#fff" }}>{w.zh}</span>
              <SpeakButton text={w.zh} size={12} />
            </div>
            <span style={{ fontSize: 13, color: "#c92929", fontWeight: 600 }}>{w.pinyin}</span>
            <span style={{ fontSize: 14, color: "#bbb" }}>{w.id}</span>
            <span style={{ fontSize: 11, color: "#555", marginTop: 2 }}>HSK {w.level}</span>
          </div>
        ))}
      </div>
      {filtered.length === 0 && (
        <p style={{ color: "#555", textAlign: "center", marginTop: 40 }}>Tidak ditemukan.</p>
      )}
    </div>
  );
}
