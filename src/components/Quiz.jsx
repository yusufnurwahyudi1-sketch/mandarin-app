import { useState } from "react";
import { VOCABULARY } from "../data";
import { shuffle } from "../utils";
import SpeakButton from "./SpeakButton";

export default function Quiz() {
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const startQuiz = () => {
    const pool = shuffle(VOCABULARY).slice(0, 10);
    const qs = pool.map((word) => {
      const wrongs = shuffle(VOCABULARY.filter((w) => w.zh !== word.zh)).slice(0, 3);
      const options = shuffle([word, ...wrongs]);
      return { word, options };
    });
    setQuestions(qs);
    setIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setStarted(true);
  };

  const answer = (opt) => {
    if (selected) return;
    setSelected(opt);
    if (opt.zh === questions[idx].word.zh) setScore((s) => s + 1);
    setTimeout(() => {
      if (idx + 1 >= questions.length) setFinished(true);
      else { setIdx((i) => i + 1); setSelected(null); }
    }, 1200);
  };

  if (!started) return (
    <div style={{ textAlign: "center", maxWidth: 480, margin: "0 auto" }}>
      <div style={{ fontSize: 72, marginBottom: 16 }}>🎯</div>
      <h2 style={{ color: "#fff", fontSize: 28, fontWeight: 800, marginBottom: 12 }}>Kuis Kosakata</h2>
      <p style={{ color: "#aaa", lineHeight: 1.7, marginBottom: 32, fontSize: 15 }}>
        10 soal acak dari kosakata HSK 1 & 2. Pilih terjemahan yang benar dalam bahasa Indonesia!
      </p>
      <button
        onClick={startQuiz}
        style={{
          padding: "14px 40px", fontSize: 16, fontWeight: 700,
          background: "#c92929", border: "none", borderRadius: 30,
          color: "#fff", cursor: "pointer", fontFamily: "inherit",
          transition: "opacity .2s",
        }}
      >
        Mulai Kuis →
      </button>
    </div>
  );

  if (finished) return (
    <div style={{ textAlign: "center", maxWidth: 480, margin: "0 auto" }}>
      <div style={{ fontSize: 72, marginBottom: 16 }}>
        {score >= 8 ? "🏆" : score >= 5 ? "👍" : "📚"}
      </div>
      <h2 style={{ color: "#fff", fontSize: 40, fontWeight: 800 }}>{score}/10</h2>
      <p style={{ color: "#d4af37", fontSize: 20, marginBottom: 8, fontWeight: 600 }}>
        {score === 10 ? "Sempurna! 完美！" : score >= 8 ? "Luar biasa! 很棒！" : score >= 5 ? "Bagus! 不错！" : "Terus belajar! 加油！"}
      </p>
      <p style={{ color: "#777", marginBottom: 32 }}>Nilai Anda: {score * 10}%</p>
      <button
        onClick={startQuiz}
        style={{
          padding: "12px 32px", fontSize: 15, fontWeight: 700,
          background: "#c92929", border: "none", borderRadius: 30,
          color: "#fff", cursor: "pointer", fontFamily: "inherit",
        }}
      >
        Coba Lagi
      </button>
    </div>
  );

  const q = questions[idx];
  return (
    <div style={{ maxWidth: 560, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", color: "#777", fontSize: 13, marginBottom: 20 }}>
        <span>Soal {idx + 1} / 10</span>
        <span style={{ color: "#d4af37" }}>Skor: {score}</span>
      </div>

      {/* Question card */}
      <div style={{
        background: "#111", border: "1.5px solid #2a2a2a",
        borderRadius: 20, padding: "40px 32px",
        textAlign: "center", marginBottom: 24,
      }}>
        <p style={{ color: "#888", fontSize: 13, marginBottom: 12 }}>Apa artinya karakter ini?</p>
        <div style={{ fontSize: 80, fontFamily: "'Noto Serif SC', serif", color: "#fff", marginBottom: 12 }}>
          {q.word.zh}
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", alignItems: "center" }}>
          <span style={{ color: "#c92929", fontSize: 16 }}>{q.word.pinyin}</span>
          <SpeakButton text={q.word.zh} size={14} />
        </div>
      </div>

      {/* Options */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {q.options.map((opt, i) => {
          const isCorrect = opt.zh === q.word.zh;
          const isSelected = selected?.zh === opt.zh;
          let bg = "#111", border = "#2a2a2a", col = "#ddd";
          if (selected) {
            if (isCorrect) { bg = "#0a2a0a"; border = "#4caf50"; col = "#4caf50"; }
            else if (isSelected) { bg = "#2a0a0a"; border = "#f44336"; col = "#f44336"; }
          }
          return (
            <button
              key={i}
              onClick={() => answer(opt)}
              style={{
                background: bg, border: `1.5px solid ${border}`, borderRadius: 12,
                padding: "16px 12px", cursor: selected ? "default" : "pointer",
                color: col, fontSize: 15, fontWeight: 600, textAlign: "center",
                transition: "all .2s", fontFamily: "inherit",
              }}
            >
              {opt.id}
            </button>
          );
        })}
      </div>
    </div>
  );
}
