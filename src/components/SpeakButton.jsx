import { useState } from "react";
import { speak } from "../utils";

export default function SpeakButton({ text, size = 16 }) {
  const [active, setActive] = useState(false);
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        speak(text);
        setActive(true);
        setTimeout(() => setActive(false), 600);
      }}
      style={{
        background: active ? "#c9292910" : "transparent",
        border: `1.5px solid ${active ? "#c92929" : "#d4af37"}`,
        borderRadius: "50%",
        width: size + 18,
        height: size + 18,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        transition: "all .2s",
        flexShrink: 0,
        color: active ? "#c92929" : "#d4af37",
        fontSize: size - 2,
      }}
      title="Dengarkan pengucapan"
    >
      🔊
    </button>
  );
}
