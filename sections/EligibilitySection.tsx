"use client";

import { useState, useEffect, useRef, useCallback } from "react";

/* ─── constants ─── */
const MIN_W = 140, MAX_W = 400, MIN_L = 21, MAX_L = 60;
const prog  = (w) => (w - MIN_W) / (MAX_W - MIN_W);
const calcLoss = (w) => Math.round(MIN_L + prog(w) * (MAX_L - MIN_L));

const BMI_CATEGORIES = [
  { id: "under",   label: "Underweight",   range: "≤ 18.4",       dot: "#cadcf8", max: 18.4 },
  { id: "healthy", label: "Healthy Weight", range: "18.5 – 24.9", dot: "#c8edb8", max: 24.9 },
  { id: "over",    label: "Overweight",    range: "25 – 29.9",    dot: "#f5d78e", max: 29.9 },
];

function getBmiInfo(bmi) {
  if (bmi <= 18.4) return { catId: "under",   label: "Underweight",   msg: "Your BMI suggests you may be underweight. Consider speaking with a healthcare provider about healthy weight management." };
  if (bmi <= 24.9) return { catId: "healthy", label: "Healthy Weight", msg: "Your BMI is in a healthy range. Keep up with balanced nutrition and regular physical activity." };
  if (bmi <= 29.9) return { catId: "over",    label: "Overweight",    msg: "Your BMI is slightly above the healthy range. Small lifestyle changes in diet and activity can make a meaningful difference." };
  return { catId: null, label: "Obesity", msg: "Your BMI is in a range where extra support may be helpful. A personalised weight-loss medication plan could help you feel better, move more easily, and regain confidence." };
}

function gaugeColor(bmi) {
  if (bmi <= 18.4) return "#CADCF8";
  if (bmi <= 24.9) return "#7CDB5E";
  if (bmi <= 29.9) return "#F5D78E";
  return "#F8A5A5";
}

/* ─── sub-components ─── */

function BmiModal({ bmi, open, onClose }) {
  const info   = bmi != null ? getBmiInfo(bmi) : null;
  const arcLen = 252;
  const t      = bmi != null ? Math.min(1, Math.max(0, (bmi - 10) / 40)) : 0;

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, onClose]);

  return (
    <div
      className={`bwl-modal-overlay${open ? " bwl-open" : ""}`}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bwl-modal">
        <button className="bwl-modal-close" onClick={onClose}>✕</button>

        {/* Gauge column */}
        <div className="bwl-gauge-col">
          <div className="bwl-gauge-title">Body Mass Index</div>
          <div className="bwl-gauge-wrap">
            <svg className="bwl-gauge-svg" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M 30 150 A 80 80 0 1 1 170 150" stroke="#E8E8E8" strokeWidth="18" strokeLinecap="round" fill="none" />
              <path
                d="M 30 150 A 80 80 0 1 1 170 150"
                stroke={bmi != null ? gaugeColor(bmi) : "#F8A5A5"}
                strokeWidth="18"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={`${t * arcLen} ${arcLen}`}
                style={{ transition: "stroke-dasharray 0.6s cubic-bezier(0.4,0,0.2,1), stroke 0.4s" }}
              />
            </svg>
            <div className="bwl-gauge-center">
              <span className="bwl-gauge-bmi-val">{bmi ?? "--"}</span>
              <span className="bwl-gauge-bmi-lbl">Your BMI</span>
            </div>
          </div>
          <p className="bwl-gauge-desc">BMI uses your height and weight to estimate if your weight is in a healthy range.*</p>
        </div>

        {/* Categories column */}
        <div className="bwl-cats-col">
          {BMI_CATEGORIES.map((cat) => (
            <div key={cat.id} className={`bwl-cat-row${info?.catId === cat.id ? " bwl-active" : ""}`}>
              <div className="bwl-cat-left">
                <div className="bwl-cat-dot" style={{ background: cat.dot }} />
                <span className="bwl-cat-name">{cat.label}</span>
              </div>
              <span className="bwl-cat-range">{cat.range}</span>
            </div>
          ))}

          {/* Obesity / active box */}
          {info && (
            <div className="bwl-active-box">
              <div className="bwl-active-title">
                <span>→</span>
                <span>{info.label}</span>
                {info.catId === null && <span style={{ marginLeft: "auto" }}>≥ 30</span>}
              </div>
              <p>{info.msg}</p>
            </div>
          )}

          <p className="bwl-modal-disclaimer">
            *BMI doesn&apos;t directly measure body fat and may not accurately reflect health for people with high muscle mass, pregnant women, children, older adults, or certain ethnic groups. The BMI calculator does not determine eligibility for weight-loss treatments.
          </p>
        </div>
      </div>
    </div>
  );
}

function WeightLossCard() {
  const [weight, setWeight]     = useState(200);
  const waveRef                 = useRef(null);
  const viewportRef             = useRef(null);

  const updateWave = useCallback((w) => {
    if (!waveRef.current || !viewportRef.current) return;
    const t   = prog(w);
    const vpW = viewportRef.current.offsetWidth;
    waveRef.current.style.transform = `translateX(-${t * vpW}px)`;
  }, []);

  useEffect(() => {
    updateWave(weight);
    const onResize = () => updateWave(weight);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [weight, updateWave]);

  const t          = prog(weight);
  const sliderBg   = `linear-gradient(to right,#C3EC82 0%,#C3EC82 ${t*100}%,#EEEEEE ${t*100}%,#EEEEEE 100%)`;

  return (
    <div className="bwl-loss-card">
      <div style={{ width:"100%", textAlign:"center", display:"flex", flexDirection:"column", alignItems:"center", gap:"8px" }}>
        <div className="bwl-loss-label">You could lose:</div>
        <div className="bwl-loss-value">
          <span>{calcLoss(weight)}</span>
          <span className="bwl-unit">lbs</span>
        </div>
      </div>

      <div className="bwl-visualizer">
        <div className="bwl-pointer-row">
          <img className="bwl-polygon-arrow"
            src="https://cdn.prod.website-files.com/6a071fa95dd6adbb58e14102/6a0c6643a897185419efcc80_Polygon%201.png"
            alt="pointer"
          />
        </div>
        <div className="bwl-waveform-viewport" ref={viewportRef}>
          <div className="bwl-waveform-strip" ref={waveRef}>
            {[0,1].map((i) => (
              <img key={i} className="bwl-waveform-img"
                src="https://cdn.prod.website-files.com/6a071fa95dd6adbb58e14102/6a0c664396ad9e4f4f211a1f_Frame%201410086635.png"
                alt="waveform"
              />
            ))}
          </div>
        </div>
      </div>

      <div style={{ width:"100%" }}>
        <div className="bwl-starting-row">
          <span className="bwl-starting-label">Starting Weight:</span>
          <span className="bwl-starting-badge">{weight}lbs</span>
        </div>
        <div className="bwl-slider-wrapper">
          <input
            type="range"
            className="bwl-weight-slider"
            min={MIN_W} max={MAX_W} value={weight} step={1}
            style={{ background: sliderBg }}
            onChange={(e) => setWeight(parseInt(e.target.value))}
          />
          <div className="bwl-slider-labels">
            <span>140 lbs</span>
            <span>400 lbs</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── main export ─── */
export default function BmiWeightLossSection() {
  const [heightFt, setHeightFt] = useState("");
  const [heightIn, setHeightIn] = useState("");
  const [weightLbs, setWeightLbs] = useState("");
  const [bmiDisplay, setBmiDisplay] = useState("0");
  const [modalBmi, setModalBmi]     = useState(null);
  const [modalOpen, setModalOpen]   = useState(false);

  const calcBMI = () => {
    const ft  = parseFloat(heightFt)  || 0;
    const ins = parseFloat(heightIn)  || 0;
    const lbs = parseFloat(weightLbs) || 0;
    if (!ft && !ins) { alert("Please enter your height."); return; }
    if (!lbs)        { alert("Please enter your weight."); return; }
    const totalIn = ft * 12 + ins;
    const bmi     = Math.round((lbs / (totalIn * totalIn)) * 703 * 10) / 10;
    setBmiDisplay(String(bmi));
    setModalBmi(bmi);
    setModalOpen(true);
  };

  return (
    <>
      <style>{css}</style>
      <div className="bwl-wrap">
        <section className="w-full bg-white py-14 sm:py-16 xl:py-20 2xl:py-24">
          <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 xl:px-0">
        <div className="bwl-grid">

          {/* LEFT — BMI Calculator */}
          <div className="bwl-bmi-card">
            <div>
              <h2>Check Your BMI</h2>
              <p className="bwl-subtitle">Enter your height and weight below</p>
            </div>
            <div className="bwl-bmi-display">{bmiDisplay}</div>

            <div className="bwl-field-group">
              <label>Height</label>
              <div className="bwl-input-row">
                <div className="bwl-input-wrap">
                  <input type="number" placeholder="Feet"   min="1" max="8"  inputMode="decimal" value={heightFt} onChange={(e)=>setHeightFt(e.target.value)} />
                  <span>ft</span>
                </div>
                <div className="bwl-input-wrap">
                  <input type="number" placeholder="Inches" min="0" max="11" inputMode="decimal" value={heightIn} onChange={(e)=>setHeightIn(e.target.value)} />
                  <span>in</span>
                </div>
              </div>
            </div>

            <div className="bwl-field-group">
              <label>Weight</label>
              <div className="bwl-input-wrap">
                <input type="number" placeholder="Weight (Pounds)" min="50" max="700" inputMode="decimal" value={weightLbs} onChange={(e)=>setWeightLbs(e.target.value)} />
                <span>lbs</span>
              </div>
            </div>

            <button className="bwl-btn-calc" onClick={calcBMI}>Calculate BMI</button>
          </div>

          {/* MIDDLE — Media */}
          <div className="bwl-media-card">
            <img
              src="https://cdn.prod.website-files.com/6a071fa95dd6adbb58e14102/6a1a0c99e3989cac53778511_hokme%20(1).png"
              alt="Semaglutide Compounded GLP-1"
            />
          </div>

          {/* RIGHT — Weight Loss Estimator */}
          <WeightLossCard />
        </div>
          </div>
        </section>
      </div>

      <BmiModal bmi={modalBmi} open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

/* ─── scoped styles (identical to original, inlined for portability) ─── */
const css = `
  .bwl-wrap *, .bwl-wrap *::before, .bwl-wrap *::after { box-sizing: border-box; }

  .bwl-wrap {
    --bwl-green:#c3ec82; --bwl-black:#1c1e16; --bwl-white:#ffffff;
    --bwl-gray-100:#f7f7f7; --bwl-gray-200:#eeeeee;
    --bwl-gray-400:#aaaaaa; --bwl-gray-600:#7c8268;
    --bwl-pink:#f8a5a5; --bwl-pink-bg:#fde8e8;
    --bwl-radius:32px; --bwl-shadow:0 4px 32px rgba(0,0,0,.08);
    width:100%; font-family:inherit;
  }

  .bwl-grid { display:grid; grid-template-columns:1fr 1fr 1fr; gap:40px; align-items:stretch; width:100%; }

  /* BMI card */
  .bwl-bmi-card { background:rgba(255,255,255,0.2); border-radius:var(--bwl-radius); padding:24px; border:1px solid rgba(0,0,0,0.05); display:flex; flex-direction:column; gap:10px; min-width:0; }
  .bwl-bmi-card h2 { font-size:36px; font-weight:600; color:var(--bwl-black); margin-bottom:8px; line-height:1.2; }
  .bwl-subtitle { font-size:20px; color:var(--bwl-gray-600); margin-top:0; }
  .bwl-bmi-display { font-size:100px; font-weight:600; color:var(--bwl-black); line-height:1;padding-top:20px;padding-bottom:20px; }
  .bwl-field-group { display:flex; flex-direction:column; gap:15px; }
  .bwl-field-group label { font-size:20px; font-weight:400; color:var(--bwl-gray-600); }
  .bwl-input-row { display:flex; gap:8px; }
  .bwl-input-wrap { flex:1; position:relative; }
  .bwl-input-wrap input { width:100%; border:1.5px solid var(--bwl-gray-200); border-radius:10px; padding:10px 36px 10px 12px; font-size:16px; font-weight:400; font-family:inherit; color:var(--bwl-black); background:var(--bwl-gray-100); outline:none; transition:border-color .2s; -webkit-appearance:none; appearance:none; }
  .bwl-input-wrap input:focus { border-color:var(--bwl-green); background:var(--bwl-white); }
  .bwl-input-wrap input::-webkit-inner-spin-button, .bwl-input-wrap input::-webkit-outer-spin-button { -webkit-appearance:none; }
  .bwl-input-wrap input[type="number"] { -moz-appearance:textfield; }
  .bwl-input-wrap span { position:absolute; right:10px; top:50%; transform:translateY(-50%); font-size:11px; color:var(--bwl-gray-400); font-weight:500; pointer-events:none; }
  .bwl-btn-calc { width:100%; background:var(--bwl-black); color:var(--bwl-white); border:none; border-radius:99px; padding-top:16px; padding-bottom:16px;padding-left:24px; padding-right:24px; font-size:20px; font-family:inherit; font-weight:600; cursor:pointer; transition:opacity .2s,transform .1s; letter-spacing:.3px; margin-top:20px; }
  .bwl-btn-calc:hover { opacity:.85; }
  .bwl-btn-calc:active { transform:scale(.98); }

  /* Media card */
  .bwl-media-card { border-radius:var(--bwl-radius); overflow:hidden; box-shadow:var(--bwl-shadow); background:linear-gradient(145deg,#cce8f4,#e0f5d8); position:relative; min-height:500px; display:flex; align-items:center; justify-content:center; min-width:0; }
  .bwl-media-card img, .bwl-media-card video { width:100%; height:100%; object-fit:cover; position:absolute; inset:0; display:block; }

  /* Loss card */
  .bwl-loss-card { background:rgba(255,255,255,0.2); border-radius:var(--bwl-radius); border:1px solid rgba(0,0,0,0.05); padding:24px; display:flex; flex-direction:column; align-items:center; justify-content:space-between; gap:10px; min-width:0; }
  .bwl-loss-label { font-size:20px; color:var(--bwl-gray-600); font-weight:400; margin-bottom:4px; }
  .bwl-loss-value { font-size:100px; font-weight:700; color:var(--bwl-black); line-height:1; display:flex; align-items:flex-end; gap:4px; margin-bottom:8px; }
  .bwl-unit { font-size:60px; font-weight:600; color:var(--bwl-black); margin-bottom:8px; }
  .bwl-visualizer { width:100%; display:flex; flex-direction:column; align-items:center; margin-bottom:14px; border-radius:8px; }
  .bwl-pointer-row { width:100%; height:22px; display:flex; align-items:center; justify-content:center; margin-bottom:4px; }
  .bwl-polygon-arrow { width:18px; height:18px; object-fit:contain; display:block; filter:drop-shadow(0 2px 4px rgba(0,0,0,.15)); }
  .bwl-waveform-viewport { width:100%; overflow:hidden; position:relative; border-radius:6px; }
  .bwl-waveform-strip { display:flex; flex-direction:row; width:200%; will-change:transform; transition:transform .25s cubic-bezier(.4,0,.2,1); }
  .bwl-waveform-img { width:50%; height:auto; display:block; }
  .bwl-starting-row { display:flex; flex-direction:column; align-items:center; gap:8px; width:100%; margin-bottom:10px; }
  .bwl-starting-label { font-size:20px; color:var(--bwl-gray-600); font-weight:500; }
  .bwl-starting-badge { background:var(--bwl-green); color:var(--bwl-black); font-size:20px; font-weight:600; padding:4px 14px; border-radius:20px; transition:all .2s; font-family:inherit; }
  .bwl-slider-wrapper { width:100%; padding:0 4px; margin-top:2px; }
  .bwl-weight-slider { -webkit-appearance:none; appearance:none; width:100%; height:6px; border-radius:10px; outline:none; cursor:pointer; }
  .bwl-weight-slider::-webkit-slider-thumb { -webkit-appearance:none; appearance:none; width:22px; height:22px; border-radius:50%; background:var(--bwl-white); border:3px solid var(--bwl-green); box-shadow:0 2px 8px rgba(0,0,0,.15); cursor:pointer; transition:transform .15s; }
  .bwl-weight-slider::-webkit-slider-thumb:hover { transform:scale(1.15); }
  .bwl-weight-slider::-moz-range-thumb { width:22px; height:22px; border-radius:50%; background:var(--bwl-white); border:3px solid var(--bwl-green); box-shadow:0 2px 8px rgba(0,0,0,.15); cursor:pointer; }
  .bwl-slider-labels { display:flex; justify-content:space-between; margin-top:6px; font-size:11px; color:var(--bwl-gray-400); font-weight:500; }

  /* Modal */
  .bwl-modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,.4); backdrop-filter:blur(4px); -webkit-backdrop-filter:blur(4px); display:flex; align-items:center; justify-content:center; z-index:99999; opacity:0; pointer-events:none; transition:opacity .25s; padding:20px; }
  .bwl-modal-overlay.bwl-open { opacity:1; pointer-events:all; }
  .bwl-modal { background:#fff; border-radius:24px; width:100%; max-width:780px; max-height:90vh; overflow-y:auto; padding:40px 36px; display:grid; grid-template-columns:1fr 1fr; gap:36px; position:relative; transform:scale(.92) translateY(20px); transition:transform .28s cubic-bezier(.34,1.56,.64,1); box-shadow:0 24px 80px rgba(0,0,0,.18); }
  .bwl-modal-overlay.bwl-open .bwl-modal { transform:scale(1) translateY(0); }
  .bwl-modal-close { position:absolute; top:16px; right:16px; width:36px; height:36px; border-radius:50%; background:#fff; border:none; font-size:18px; cursor:pointer; display:flex; align-items:center; justify-content:center; color:var(--bwl-black); transition:background .2s; font-weight:700; font-family:inherit; line-height:1; }
  .bwl-modal-close:hover { background:var(--bwl-gray-400); color:var(--bwl-white); }
  .bwl-gauge-col { display:flex; flex-direction:column; align-items:center; gap:16px; }
  .bwl-gauge-title { font-size:22px; font-weight:700; color:var(--bwl-black); text-align:center; }
  .bwl-gauge-wrap { position:relative; width:200px; height:200px; border-radius:20px; border:1.5px solid #e8e8f0; background:linear-gradient(135deg,#f8f4ff 0%,#eef6ff 100%); display:flex; align-items:center; justify-content:center; flex-shrink:0; }
  .bwl-gauge-svg { position:absolute; inset:0; width:100%; height:100%; }
  .bwl-gauge-center { text-align:center; z-index:1; }
  .bwl-gauge-bmi-val { font-size:44px; font-weight:700; color:var(--bwl-black); line-height:1; display:block; }
  .bwl-gauge-bmi-lbl { font-size:13px; color:var(--bwl-gray-600); }
  .bwl-gauge-desc { font-size:13px; color:var(--bwl-gray-600); text-align:center; line-height:1.6; }
  .bwl-cats-col { display:flex; flex-direction:column; gap:12px; }
  .bwl-cat-row { display:flex; align-items:center; justify-content:space-between; padding:12px 16px; border-radius:12px; border:1.5px solid transparent; transition:all .2s; }
  .bwl-cat-row.bwl-active { background:var(--bwl-pink-bg); border-color:var(--bwl-pink); }
  .bwl-cat-left { display:flex; align-items:center; gap:10px; }
  .bwl-cat-dot { width:12px; height:12px; border-radius:50%; flex-shrink:0; }
  .bwl-cat-name { font-size:15px; font-weight:500; color:var(--bwl-black); }
  .bwl-cat-range { font-size:14px; color:var(--bwl-gray-600); font-weight:500; }
  .bwl-active-box { background:var(--bwl-pink-bg); border-radius:14px; padding:16px; border:1.5px solid var(--bwl-pink); }
  .bwl-active-box .bwl-active-title { display:flex; align-items:center; gap:6px; font-size:16px; font-weight:700; color:var(--bwl-black); margin-bottom:8px; }
  .bwl-active-box p { font-size:13px; color:#555; line-height:1.55; margin-bottom:14px; }
  .bwl-modal-disclaimer { font-size:11px; color:var(--bwl-gray-400); line-height:1.6; margin-top:4px; }

  /* Responsive */
  @media (max-width:991px) {
    .bwl-grid { grid-template-columns:1fr 1fr; grid-template-areas:"bmi loss" "media media"; gap:24px; }
    .bwl-bmi-card { grid-area:bmi; }
    .bwl-loss-card { grid-area:loss; }
    .bwl-media-card { grid-area:media; justify-self:center; width:calc(50% - 12px); min-height:500px; }
    .bwl-modal { grid-template-columns:1fr 1fr; gap:24px; padding:32px 24px; }
  }
  @media (max-width:767px) {
    .bwl-grid { grid-template-columns:1fr; grid-template-areas:"bmi" "media" "loss"; gap:16px; }
    .bwl-media-card { min-height:500px; width:100%; }
    .bwl-bmi-card { padding:20px; }
    .bwl-loss-card { padding:20px; }
    .bwl-loss-value { font-size:52px; }
    .bwl-modal { grid-template-columns:1fr; padding:28px 20px; gap:24px; }
    .bwl-gauge-wrap { width:160px; height:160px; }
    .bwl-gauge-bmi-val { font-size:36px; }
  }
  @media (max-width:479px) {
    .bwl-bmi-card h2 { font-size:18px; }
    .bwl-bmi-display { font-size:40px; }
    .bwl-loss-value { font-size:44px; }
    .bwl-unit { font-size:20px; }
    .bwl-modal { padding:24px 16px; }
    .bwl-gauge-wrap { width:140px; height:140px; }
    .bwl-gauge-bmi-val { font-size:30px; }
    .bwl-gauge-title { font-size:18px; }
  }
`;