import { useState } from "react";
import Flashcards from "./components/Flashcards";
import Tones from "./components/Tones";
import Phrases from "./components/Phrases";
import VocabList from "./components/VocabList";
import Quiz from "./components/Quiz";

const TABS = [
  { id: "flashcard", label: "Flashcard", icon: "🃏" },
  { id: "tones",     label: "Nada",      icon: "🎵" },
  { id: "phrases",   label: "Frasa",     icon: "💬" },
  { id: "vocab",     label: "Kosakata",  icon: "📖" },
  { id: "quiz",      label: "Kuis",      icon: "🎯" },
];

export default function App() {
  const [tab, setTab] = useState("flashcard");

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#fff", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      {/* Ambient glow */}
      <div style={{ position: "fixed", top: 0, right: 0, width: 400, height: 400, background: "radial-gradient(circle, #c9292910 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: 0, left: 0, width: 300, height: 300, background: "radial-gradient(circle, #d4af3708 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 820, margin: "0 auto", padding: "24px 16px 100px" }}>

        {/* Header */}
        <header style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ fontSize: 12, letterSpacing: 4, color: "#d4af37", textTransform: "uppercase", marginBottom: 8 }}>
            学中文 · Belajar Mandarin
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(32px, 8vw, 52px)",
            fontWeight: 800,
            background: "linear-gradient(135deg, #fff 0%, #d4af37 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            margin: 0,
            lineHeight: 1.1,
          }}>
            中文学习
          </h1>
          <p style={{ color: "#555", fontSize: 13, marginTop: 10 }}>
            Flashcard · Nada · Frasa · Kosakata · Kuis
          </p>
        </header>

        {/* Main card */}
        <div style={{ background: "#0e0e0e", border: "1.5px solid #1f1f1f", borderRadius: 24, padding: "28px 20px" }}>

          {/* Tab bar */}
          <div style={{ display: "flex", gap: 6, marginBottom: 28, overflowX: "auto", paddingBottom: 4, scrollbarWidth: "none" }}>
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                style={{
                  padding: "9px 16px",
                  borderRadius: 12,
                  flexShrink: 0,
                  background: tab === t.id ? "#c92929" : "#161616",
                  border: `1.5px solid ${tab === t.id ? "#c92929" : "#2a2a2a"}`,
                  color: tab === t.id ? "#fff" : "#777",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  fontSize: 13,
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  transition: "all .2s",
                }}
              >
                <span>{t.icon}</span> {t.label}
              </button>
            ))}
          </div>

          {/* Page content */}
          {tab === "flashcard" && <Flashcards />}
          {tab === "tones"     && <Tones />}
          {tab === "phrases"   && <Phrases />}
          {tab === "vocab"     && <VocabList />}
          {tab === "quiz"      && <Quiz />}
        </div>

        <p style={{ textAlign: "center", color: "#2a2a2a", fontSize: 12, marginTop: 24 }}>
          加油！ Semangat belajar! · Klik 🔊 untuk mendengar pengucapan
        </p>
      </div>
    </div>
  );
}
