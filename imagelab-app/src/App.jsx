import { useState, useEffect, useCallback } from "react";

// ── Data ────────────────────────────────────────────────────────────────────
const SUBJECTS = 5;
const SAMPLES = 20;

// Picsum seeds garantizan que la misma combinación sujeto+muestra
// siempre devuelva la misma imagen (consistencia visual)
const imgUrl = (subj, sample, size = 600) =>
  `https://picsum.photos/seed/subj${subj}sample${sample}/${size}/${size}`;

const thumbUrl = (subj, sample) => imgUrl(subj, sample, 80);

const subjectColors = [
  { bg: "#1e3a5f", accent: "#60a5fa", label: "S1", ring: "#3b82f6" },
  { bg: "#3b1f3a", accent: "#e879f9", label: "S2", ring: "#d946ef" },
  { bg: "#1a3a2a", accent: "#34d399", label: "S3", ring: "#10b981" },
  { bg: "#3a2a10", accent: "#fbbf24", label: "S4", ring: "#f59e0b" },
  { bg: "#3a1a1a", accent: "#f87171", label: "S5", ring: "#ef4444" },
];

// ── Sub-components ───────────────────────────────────────────────────────────

function SampleGrid({ selected, onSelect, accentColor }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(5, 1fr)",
      gap: 4,
    }}>
      {Array.from({ length: SAMPLES }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          onClick={() => onSelect(n)}
          style={{
            aspectRatio: "1",
            borderRadius: 5,
            border: selected === n
              ? `2px solid ${accentColor}`
              : "1.5px solid #2a2a3a",
            background: selected === n ? `${accentColor}22` : "#12121c",
            color: selected === n ? accentColor : "#6b7280",
            fontSize: 11,
            fontWeight: 600,
            cursor: "pointer",
            transition: "all 0.15s",
            fontFamily: "'DM Mono', monospace",
          }}
        >
          {String(n).padStart(2, "0")}
        </button>
      ))}
    </div>
  );
}

function SubjectSelector({ value, onChange, exclude }) {
  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      {Array.from({ length: SUBJECTS }, (_, i) => i + 1).map((s) => {
        const col = subjectColors[s - 1];
        const active = value === s;
        return (
          <button
            key={s}
            onClick={() => onChange(s)}
            disabled={exclude === s}
            style={{
              padding: "5px 14px",
              borderRadius: 20,
              border: active ? `1.5px solid ${col.accent}` : "1.5px solid #2a2a3a",
              background: active ? `${col.accent}18` : "transparent",
              color: active ? col.accent : "#6b7280",
              fontSize: 12,
              fontWeight: 600,
              cursor: exclude === s ? "not-allowed" : "pointer",
              opacity: exclude === s ? 0.3 : 1,
              transition: "all 0.15s",
              fontFamily: "'DM Mono', monospace",
              letterSpacing: "0.04em",
            }}
          >
            S{s}
          </button>
        );
      })}
    </div>
  );
}

function Filmstrip({ subj, activeN, onSelect }) {
  const col = subjectColors[subj - 1];
  return (
    <div style={{
      display: "flex",
      gap: 6,
      overflowX: "auto",
      paddingBottom: 4,
      scrollbarWidth: "thin",
      scrollbarColor: "#2a2a3a transparent",
    }}>
      {Array.from({ length: SAMPLES }, (_, i) => i + 1).map((n) => (
        <div
          key={n}
          onClick={() => onSelect(n)}
          style={{
            flexShrink: 0,
            width: 52,
            height: 52,
            borderRadius: 6,
            overflow: "hidden",
            border: activeN === n
              ? `2.5px solid ${col.accent}`
              : "2px solid #1e1e2e",
            cursor: "pointer",
            transition: "border-color 0.15s, transform 0.15s",
            transform: activeN === n ? "scale(1.08)" : "scale(1)",
            position: "relative",
          }}
        >
          <img
            src={thumbUrl(subj, n)}
            alt={`S${subj} M${n}`}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            loading="lazy"
          />
          <div style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            background: "rgba(0,0,0,0.55)",
            color: "#fff",
            fontSize: 9,
            fontWeight: 700,
            textAlign: "center",
            padding: "1px 0",
            fontFamily: "'DM Mono', monospace",
          }}>
            {String(n).padStart(2, "0")}
          </div>
        </div>
      ))}
    </div>
  );
}

function ImagePanel({ subj, sample, panelId, onSubjChange, onSampleChange, excludeSubj, modeIsMuestras, fixedSubj }) {
  const col = subjectColors[subj - 1];
  const [loaded, setLoaded] = useState(false);
  const [imgKey, setImgKey] = useState(0);

  useEffect(() => {
    setLoaded(false);
    const t = setTimeout(() => setImgKey(k => k + 1), 10);
    return () => clearTimeout(t);
  }, [subj, sample]);

  const goNext = () => { if (sample < SAMPLES) onSampleChange(sample + 1); };
  const goPrev = () => { if (sample > 1) onSampleChange(sample - 1); };

  return (
    <div style={{
      background: "#0d0d1a",
      border: `1px solid #1e1e2e`,
      borderRadius: 14,
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      boxShadow: `0 0 0 1px ${col.ring}22, 0 8px 32px rgba(0,0,0,0.5)`,
    }}>
      {/* Header */}
      <div style={{
        padding: "12px 16px",
        borderBottom: "1px solid #1e1e2e",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#10101e",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: col.bg,
            border: `1.5px solid ${col.accent}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 10,
            fontWeight: 700,
            color: col.accent,
            fontFamily: "'DM Mono', monospace",
          }}>
            {col.label}
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#e2e8f0", fontFamily: "'DM Mono', monospace" }}>
              Sujeto {subj}
            </div>
            <div style={{ fontSize: 10, color: col.accent, fontFamily: "'DM Mono', monospace" }}>
              muestra {String(sample).padStart(2, "0")} / 20
            </div>
          </div>
        </div>
        <div style={{
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.1em",
          color: col.accent,
          background: `${col.accent}15`,
          border: `1px solid ${col.accent}40`,
          padding: "3px 10px",
          borderRadius: 20,
          fontFamily: "'DM Mono', monospace",
        }}>
          Panel {panelId}
        </div>
      </div>

      {/* Image */}
      <div style={{ position: "relative", aspectRatio: "1", background: "#07070f", overflow: "hidden" }}>
        {!loaded && (
          <div style={{
            position: "absolute", inset: 0,
            display: "flex", alignItems: "center", justifyContent: "center",
            flexDirection: "column", gap: 10,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%",
              border: `3px solid ${col.accent}30`,
              borderTopColor: col.accent,
              animation: "spin 0.8s linear infinite",
            }} />
            <span style={{ fontSize: 11, color: "#4b5563", fontFamily: "'DM Mono', monospace" }}>
              cargando...
            </span>
          </div>
        )}
        <img
          key={imgKey}
          src={imgUrl(subj, sample)}
          alt={`Sujeto ${subj} muestra ${sample}`}
          onLoad={() => setLoaded(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        />
        {/* Corner label */}
        <div style={{
          position: "absolute", top: 8, left: 8,
          background: "rgba(0,0,0,0.7)",
          backdropFilter: "blur(4px)",
          border: `1px solid ${col.accent}50`,
          borderRadius: 6,
          padding: "3px 8px",
          fontSize: 11,
          fontWeight: 700,
          color: col.accent,
          fontFamily: "'DM Mono', monospace",
        }}>
          S{subj} · M{String(sample).padStart(2, "0")}
        </div>
      </div>

      {/* Navigation */}
      <div style={{
        padding: "10px 14px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderTop: "1px solid #1e1e2e",
        background: "#10101e",
      }}>
        <button
          onClick={goPrev}
          disabled={sample <= 1}
          style={navBtnStyle(col.accent, sample <= 1)}
        >
          ← prev
        </button>
        <div style={{ display: "flex", gap: 4 }}>
          {[-2,-1,0,1,2].map(offset => {
            const n = sample + offset;
            if (n < 1 || n > SAMPLES) return <div key={offset} style={{ width: 8 }} />;
            return (
              <div
                key={offset}
                onClick={() => onSampleChange(n)}
                style={{
                  width: offset === 0 ? 20 : 8,
                  height: 8,
                  borderRadius: 4,
                  background: offset === 0 ? col.accent : "#2a2a3a",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              />
            );
          })}
        </div>
        <button
          onClick={goNext}
          disabled={sample >= SAMPLES}
          style={navBtnStyle(col.accent, sample >= SAMPLES)}
        >
          next →
        </button>
      </div>

      {/* Controls */}
      <div style={{ padding: "14px 16px", borderTop: "1px solid #1e1e2e" }}>
        {!modeIsMuestras && (
          <>
            <div style={{ fontSize: 10, fontWeight: 600, color: "#4b5563", letterSpacing: "0.08em", marginBottom: 8, fontFamily: "'DM Mono', monospace", textTransform: "uppercase" }}>
              cambiar sujeto
            </div>
            <SubjectSelector value={subj} onChange={onSubjChange} exclude={excludeSubj} />
            <div style={{ marginTop: 12, fontSize: 10, fontWeight: 600, color: "#4b5563", letterSpacing: "0.08em", marginBottom: 8, fontFamily: "'DM Mono', monospace", textTransform: "uppercase" }}>
              muestra
            </div>
          </>
        )}
        {modeIsMuestras && (
          <div style={{ fontSize: 10, fontWeight: 600, color: "#4b5563", letterSpacing: "0.08em", marginBottom: 8, fontFamily: "'DM Mono', monospace", textTransform: "uppercase" }}>
            seleccionar muestra
          </div>
        )}
        <SampleGrid selected={sample} onSelect={onSampleChange} accentColor={col.accent} />
      </div>

      {/* Filmstrip */}
      <div style={{ padding: "0 16px 14px" }}>
        <div style={{ fontSize: 10, fontWeight: 600, color: "#4b5563", letterSpacing: "0.08em", marginBottom: 8, fontFamily: "'DM Mono', monospace", textTransform: "uppercase" }}>
          todas las muestras
        </div>
        <Filmstrip subj={subj} activeN={sample} onSelect={onSampleChange} />
      </div>
    </div>
  );
}

function navBtnStyle(accent, disabled) {
  return {
    padding: "5px 12px",
    borderRadius: 6,
    border: `1px solid ${disabled ? "#1e1e2e" : accent + "50"}`,
    background: "transparent",
    color: disabled ? "#374151" : accent,
    fontSize: 11,
    fontWeight: 600,
    cursor: disabled ? "not-allowed" : "pointer",
    fontFamily: "'DM Mono', monospace",
    transition: "all 0.15s",
  };
}

// ── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [mode, setMode] = useState("sujetos"); // "sujetos" | "muestras"
  const [leftSubj, setLeftSubj] = useState(1);
  const [leftSample, setLeftSample] = useState(1);
  const [rightSubj, setRightSubj] = useState(2);
  const [rightSample, setRightSample] = useState(1);
  const [fixedSubj, setFixedSubj] = useState(1);
  const [mSampleLeft, setMSampleLeft] = useState(1);
  const [mSampleRight, setMSampleRight] = useState(5);

  const handleModeChange = (m) => setMode(m);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#07070f",
      fontFamily: "'DM Sans', sans-serif",
      color: "#e2e8f0",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500;600&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { height: 4px; width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #2a2a3a; border-radius: 4px; }
        button:focus { outline: none; }
      `}</style>

      {/* Top Bar */}
      <div style={{
        borderBottom: "1px solid #1e1e2e",
        background: "#0a0a16",
        padding: "0 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 56,
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 32, height: 32,
            background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
            borderRadius: 8,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 14, fontWeight: 700,
          }}>
            ⊞
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em" }}>ImageLab</div>
            <div style={{ fontSize: 10, color: "#4b5563", fontFamily: "'DM Mono', monospace" }}>
              5 sujetos · 20 muestras
            </div>
          </div>
        </div>

        {/* Mode Toggle */}
        <div style={{
          display: "flex",
          background: "#10101e",
          border: "1px solid #1e1e2e",
          borderRadius: 8,
          padding: 3,
          gap: 2,
        }}>
          {[
            { key: "sujetos", label: "Comparar sujetos" },
            { key: "muestras", label: "Comparar muestras" },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => handleModeChange(key)}
              style={{
                padding: "6px 16px",
                borderRadius: 6,
                border: "none",
                background: mode === key ? "#1e293b" : "transparent",
                color: mode === key ? "#e2e8f0" : "#6b7280",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.15s",
                boxShadow: mode === key ? "0 1px 4px rgba(0,0,0,0.4)" : "none",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div style={{ fontSize: 11, color: "#374151", fontFamily: "'DM Mono', monospace" }}>
          modo: <span style={{ color: "#6366f1" }}>{mode}</span>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: "24px", maxWidth: 1200, margin: "0 auto" }}>

        {/* Muestras mode: subject selector */}
        {mode === "muestras" && (
          <div style={{
            marginBottom: 20,
            background: "#0d0d1a",
            border: "1px solid #1e1e2e",
            borderRadius: 12,
            padding: "14px 18px",
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#4b5563", fontFamily: "'DM Mono', monospace", textTransform: "uppercase", letterSpacing: "0.08em", whiteSpace: "nowrap" }}>
              Sujeto fijo
            </div>
            <SubjectSelector value={fixedSubj} onChange={setFixedSubj} exclude={null} />
            <div style={{ marginLeft: "auto", fontSize: 11, color: "#4b5563", fontFamily: "'DM Mono', monospace" }}>
              comparando M{String(mSampleLeft).padStart(2,"0")} vs M{String(mSampleRight).padStart(2,"0")} · Sujeto {fixedSubj}
            </div>
          </div>
        )}

        {/* Panels grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
        }}>
          <ImagePanel
            subj={mode === "muestras" ? fixedSubj : leftSubj}
            sample={mode === "muestras" ? mSampleLeft : leftSample}
            panelId="A"
            onSubjChange={setLeftSubj}
            onSampleChange={mode === "muestras" ? setMSampleLeft : setLeftSample}
            excludeSubj={mode === "sujetos" ? rightSubj : null}
            modeIsMuestras={mode === "muestras"}
            fixedSubj={fixedSubj}
          />
          <ImagePanel
            subj={mode === "muestras" ? fixedSubj : rightSubj}
            sample={mode === "muestras" ? mSampleRight : rightSample}
            panelId="B"
            onSubjChange={setRightSubj}
            onSampleChange={mode === "muestras" ? setMSampleRight : setRightSample}
            excludeSubj={mode === "sujetos" ? leftSubj : null}
            modeIsMuestras={mode === "muestras"}
            fixedSubj={fixedSubj}
          />
        </div>

        {/* Info bar */}
        <div style={{
          marginTop: 20,
          background: "#0d0d1a",
          border: "1px solid #1e1e2e",
          borderRadius: 10,
          padding: "10px 18px",
          display: "flex",
          alignItems: "center",
          gap: 24,
          fontSize: 11,
          color: "#374151",
          fontFamily: "'DM Mono', monospace",
        }}>
          <span style={{ color: "#6366f1" }}>● ImageLab v1.0</span>
          <span>5 sujetos</span>
          <span>20 muestras por sujeto</span>
          <span>100 imágenes en total</span>
          <span style={{ marginLeft: "auto" }}>
            {mode === "sujetos"
              ? `S${leftSubj}·M${String(leftSample).padStart(2,"0")} ↔ S${rightSubj}·M${String(rightSample).padStart(2,"0")}`
              : `S${fixedSubj}·M${String(mSampleLeft).padStart(2,"0")} ↔ S${fixedSubj}·M${String(mSampleRight).padStart(2,"0")}`
            }
          </span>
        </div>
      </div>
    </div>
  );
}