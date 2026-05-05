import { TONES } from "../data";
import SpeakButton from "./SpeakButton";

export default function Tones() {
  return (
    <div style={{ maxWidth: 700, margin: "0 auto" }}>
      <p style={{ color: "#aaa", marginBottom: 28, lineHeight: 1.7, fontSize: 15 }}>
        Mandarin memiliki{" "}
        <strong style={{ color: "#d4af37" }}>4 nada + 1 nada netral</strong>.
        Nada yang berbeda = arti yang berbeda! Contoh:{" "}
        <em style={{ color: "#c92929" }}>mā, má, mǎ, mà</em> semuanya berbeda artinya.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {TONES.map((t) => (
          <div
            key={t.num}
            style={{
              background: "#111",
              border: `1.5px solid ${t.color}30`,
              borderLeft: `4px solid ${t.color}`,
              borderRadius: 16,
              padding: "20px 24px",
              display: "flex",
              gap: 20,
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: 56, height: 56, borderRadius: "50%",
                background: `${t.color}20`,
                border: `2px solid ${t.color}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 24, fontWeight: 800, color: t.color, flexShrink: 0,
                fontFamily: "'Noto Serif SC', serif",
              }}
            >
              {t.symbol}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
                <span style={{ fontWeight: 700, fontSize: 16, color: "#fff" }}>{t.name}</span>
                <span style={{ fontSize: 22, color: t.color, fontFamily: "'Noto Serif SC', serif" }}>{t.mark}</span>
                <SpeakButton text={t.speakText} size={14} />
              </div>
              <p style={{ color: "#bbb", fontSize: 14, margin: "0 0 6px" }}>{t.desc}</p>
              <p style={{ color: t.color, fontSize: 13, margin: "0 0 4px", fontWeight: 600 }}>
                Contoh: {t.example}
              </p>
              <p style={{ color: "#777", fontSize: 12, margin: 0 }}>💡 {t.tip}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
