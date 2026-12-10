import { useState } from "react";
import type { VisualizerType } from "../types/math";

interface ConceptVisualizerProps {
  type: VisualizerType;
  title: string;
  caption: string;
}

export function ConceptVisualizer({ type, title, caption }: ConceptVisualizerProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-4 mb-4 border-b border-slate-100">
        <h4 className="text-base font-semibold text-slate-900">{title}</h4>
        <span className="text-xs text-slate-500">Interaktiv model</span>
      </div>
      <p className="text-sm text-slate-600 mb-5">{caption}</p>
      <VisualizerStage type={type} />
    </div>
  );
}

function VisualizerStage({ type }: { type: VisualizerType }) {
  switch (type) {
    case "number-line":
      return <NumberLineSim />;
    case "area-grid":
      return <AreaGridSim />;
    case "motion-sim":
      return <MotionSim />;
    case "fraction-bar":
      return <FractionBarSim />;
    case "percent-scale":
      return <PercentScaleSim />;
    case "linear-graph":
      return <LinearGraphSim />;
    case "quadratic-graph":
      return <QuadraticGraphSim />;
    case "pythagoras-sim":
      return <PythagorasSim />;
    case "progression-bars":
      return <ProgressionSim />;
    case "unit-circle":
      return <UnitCircleSim />;
    case "derivative-tangent":
      return <DerivativeTangentSim />;
    default:
      return <NumberLineSim />;
  }
}

function NumberLineSim() {
  const [start, setStart] = useState(4);
  const [step, setStep] = useState(5);
  const result = start + step;
  const ticks = Array.from({ length: 25 }, (_, i) => i - 10);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>Boshlang'ich son (a)</span>
            <span className="font-mono tabular-nums text-blue-700">{start}</span>
          </div>
          <input
            type="range"
            min={-8}
            max={10}
            value={start}
            onChange={(e) => setStart(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>Siljish qadami (b)</span>
            <span className="font-mono tabular-nums text-blue-700">
              {step >= 0 ? `+${step}` : step}
            </span>
          </div>
          <input
            type="range"
            min={-8}
            max={10}
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 overflow-x-auto">
        <svg viewBox="0 0 640 120" className="w-full min-w-[480px] h-28">
          <line x1="20" y1="74" x2="620" y2="74" stroke="#94a3b8" strokeWidth="2" />
          {ticks.map((val) => {
            const x = 320 + val * 24;
            const isZero = val === 0;
            const isStart = val === start;
            const isEnd = val === result;
            return (
              <g key={val}>
                <line
                  x1={x}
                  y1={isZero ? 62 : 68}
                  x2={x}
                  y2={isZero ? 86 : 80}
                  stroke={isZero ? "#0f172a" : "#64748b"}
                  strokeWidth={isZero ? 2 : 1.2}
                />
                {val % 2 === 0 && (
                  <text
                    x={x}
                    y="102"
                    textAnchor="middle"
                    className="text-[10px] fill-slate-500 font-mono"
                  >
                    {val}
                  </text>
                )}
                {isStart && (
                  <circle cx={x} cy="74" r="5" fill="#475569" />
                )}
                {isEnd && (
                  <circle cx={x} cy="74" r="6.5" fill="#1d4ed8" />
                )}
              </g>
            );
          })}
          {step !== 0 && (
            <path
              d={`M ${320 + start * 24} 66 Q ${320 + (start + step / 2) * 24} 18 ${
                320 + result * 24
              } 66`}
              fill="none"
              stroke={step > 0 ? "#0284c7" : "#d97706"}
              strokeWidth="2.5"
              strokeDasharray="4 3"
            />
          )}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm bg-slate-50 px-4 py-2.5 rounded-lg border border-slate-200">
        <span className="text-slate-600">Ifoda va natija:</span>
        <span className="font-mono font-semibold tabular-nums text-slate-900">
          {start} {step >= 0 ? `+ ${step}` : `- ${Math.abs(step)}`} ={" "}
          <span className="text-blue-700">{result}</span>
        </span>
      </div>
    </div>
  );
}

function AreaGridSim() {
  const [rows, setRows] = useState(4);
  const [cols, setCols] = useState(6);
  const area = rows * cols;
  const perimeter = 2 * (rows + cols);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>Bo'yi (a)</span>
            <span className="font-mono tabular-nums text-blue-700">{cols} birlik</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            value={cols}
            onChange={(e) => setCols(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>Eni (b)</span>
            <span className="font-mono tabular-nums text-blue-700">{rows} birlik</span>
          </div>
          <input
            type="range"
            min={1}
            max={7}
            value={rows}
            onChange={(e) => setRows(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 flex items-center justify-center min-h-[190px]">
        <div
          className="grid gap-1 border-2 border-blue-700 bg-blue-50 p-1 rounded"
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(18px, 28px))`,
          }}
        >
          {Array.from({ length: area }).map((_, idx) => (
            <div
              key={idx}
              className="aspect-square bg-blue-600/85 rounded-[2px] border border-blue-700/30"
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 flex items-center justify-between">
          <span className="text-slate-600">Yuza (S = a · b)</span>
          <span className="font-mono font-semibold tabular-nums text-blue-700">{area} kv.bir</span>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 flex items-center justify-between">
          <span className="text-slate-600">Perimetr (P)</span>
          <span className="font-mono font-semibold tabular-nums text-slate-900">{perimeter} bir</span>
        </div>
      </div>
    </div>
  );
}

function MotionSim() {
  const [speed, setSpeed] = useState(60);
  const [time, setTime] = useState(3);
  const distance = speed * time;
  const pct = Math.min((distance / 600) * 100, 100);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>Tezlik (v)</span>
            <span className="font-mono tabular-nums text-blue-700">{speed} km/soat</span>
          </div>
          <input
            type="range"
            min={20}
            max={120}
            step={10}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>Vaqt (t)</span>
            <span className="font-mono tabular-nums text-blue-700">{time} soat</span>
          </div>
          <input
            type="range"
            min={1}
            max={5}
            value={time}
            onChange={(e) => setTime(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
        <div className="flex justify-between text-xs font-mono text-slate-500 tabular-nums">
          <span>0 km</span>
          <span>300 km</span>
          <span>600 km</span>
        </div>
        <div className="relative h-8 bg-slate-200 rounded-md overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all duration-200 flex items-center justify-end pr-2"
            style={{ width: `${Math.max(pct, 8)}%` }}
          >
            <span className="text-[11px] font-mono font-medium text-white tabular-nums">
              {distance} km
            </span>
          </div>
        </div>
        <div className="text-xs text-slate-600 font-mono tabular-nums">
          S = v · t = {speed} km/soat · {time} soat = <strong className="text-blue-700">{distance} km</strong>
        </div>
      </div>
    </div>
  );
}

function FractionBarSim() {
  const [denominator, setDenominator] = useState(6);
  const [numerator, setNumerator] = useState(4);
  const safeNumerator = Math.min(numerator, denominator);
  const decimal = (safeNumerator / denominator).toFixed(2);
  const percent = Math.round((safeNumerator / denominator) * 100);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>Surat (olingan qism)</span>
            <span className="font-mono tabular-nums text-blue-700">{safeNumerator}</span>
          </div>
          <input
            type="range"
            min={1}
            max={denominator}
            value={safeNumerator}
            onChange={(e) => setNumerator(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>Maxraj (jami bo'laklar)</span>
            <span className="font-mono tabular-nums text-blue-700">{denominator}</span>
          </div>
          <input
            type="range"
            min={2}
            max={12}
            value={denominator}
            onChange={(e) => {
              const nextDen = Number(e.target.value);
              setDenominator(nextDen);
              if (numerator > nextDen) setNumerator(nextDen);
            }}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
        <div
          className="grid gap-1.5 h-12"
          style={{ gridTemplateColumns: `repeat(${denominator}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: denominator }).map((_, i) => (
            <div
              key={i}
              className={`rounded border transition-colors ${
                i < safeNumerator
                  ? "bg-blue-600 border-blue-700"
                  : "bg-white border-slate-300"
              }`}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-mono tabular-nums pt-1">
          <span>
            Oddiy kasr: <strong className="text-blue-700">{safeNumerator}/{denominator}</strong>
          </span>
          <span>
            O'nli kasr: <strong className="text-slate-900">{decimal}</strong>
          </span>
          <span>
            Ulush: <strong className="text-slate-900">{percent}%</strong>
          </span>
        </div>
      </div>
    </div>
  );
}

function PercentScaleSim() {
  const [total, setTotal] = useState(200);
  const [percent, setPercent] = useState(25);
  const part = ((total * percent) / 100).toFixed(1).replace(/\.0$/, "");

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>Butun son (100%)</span>
            <span className="font-mono tabular-nums text-blue-700">{total}</span>
          </div>
          <input
            type="range"
            min={50}
            max={500}
            step={10}
            value={total}
            onChange={(e) => setTotal(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>Foiz (p%)</span>
            <span className="font-mono tabular-nums text-blue-700">{percent}%</span>
          </div>
          <input
            type="range"
            min={5}
            max={100}
            step={5}
            value={percent}
            onChange={(e) => setPercent(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
        <div className="h-9 bg-slate-200 rounded-md overflow-hidden flex">
          <div
            className="bg-blue-600 text-white text-xs font-mono font-medium flex items-center justify-center transition-all duration-200"
            style={{ width: `${percent}%` }}
          >
            {percent}%
          </div>
        </div>
        <div className="text-sm font-mono tabular-nums text-slate-800">
          {total} ning {percent}% i = {total} · ({percent} / 100) ={" "}
          <strong className="text-blue-700">{part}</strong>
        </div>
      </div>
    </div>
  );
}

function LinearGraphSim() {
  const [k, setK] = useState(1);
  const [b, setB] = useState(1);

  const toSvgX = (x: number) => 160 + x * 24;
  const toSvgY = (y: number) => 110 - y * 20;

  const x1 = -6;
  const x2 = 6;
  const y1 = k * x1 + b;
  const y2 = k * x2 + b;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>Burchak koeffitsiyenti (k)</span>
            <span className="font-mono tabular-nums text-blue-700">{k}</span>
          </div>
          <input
            type="range"
            min={-3}
            max={3}
            step={0.5}
            value={k}
            onChange={(e) => setK(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>Ozod had (b)</span>
            <span className="font-mono tabular-nums text-blue-700">{b}</span>
          </div>
          <input
            type="range"
            min={-4}
            max={4}
            step={1}
            value={b}
            onChange={(e) => setB(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 flex flex-col items-center">
        <svg viewBox="0 0 320 220" className="w-full max-w-[360px] h-52 bg-white rounded border border-slate-200">
          {[-4, -2, 0, 2, 4].map((v) => (
            <g key={v}>
              <line x1={toSvgX(v)} y1="10" x2={toSvgX(v)} y2="210" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="10" y1={toSvgY(v)} x2="310" y2={toSvgY(v)} stroke="#f1f5f9" strokeWidth="1" />
            </g>
          ))}
          <line x1="10" y1="110" x2="310" y2="110" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="160" y1="10" x2="160" y2="210" stroke="#94a3b8" strokeWidth="1.5" />
          <line
            x1={toSvgX(x1)}
            y1={toSvgY(y1)}
            x2={toSvgX(x2)}
            y2={toSvgY(y2)}
            stroke="#1d4ed8"
            strokeWidth="2.5"
          />
          <circle cx={toSvgX(0)} cy={toSvgY(b)} r="4.5" fill="#059669" />
          <text x={toSvgX(0) + 8} y={toSvgY(b) - 6} className="text-[10px] fill-emerald-700 font-mono">
            (0; {b})
          </text>
        </svg>
        <div className="mt-3 text-xs font-mono tabular-nums text-slate-800">
          Formula: <strong className="text-blue-700">y = {k}x {b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`}</strong>{" "}
          · {k > 0 ? "O'suvchi funksiya" : k < 0 ? "Kamayuvchi funksiya" : "Gorizontal to'g'ri chiziq"}
        </div>
      </div>
    </div>
  );
}

function QuadraticGraphSim() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-2);
  const [c, setC] = useState(-3);

  const D = b * b - 4 * a * c;
  const x0 = -b / (2 * a);
  const y0 = a * x0 * x0 + b * x0 + c;

  const toSvgX = (x: number) => 160 + x * 22;
  const toSvgY = (y: number) => 115 - y * 14;

  const points: string[] = [];
  for (let x = -6; x <= 6; x += 0.25) {
    const y = a * x * x + b * x + c;
    points.push(`${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`);
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>a</span>
            <span className="font-mono tabular-nums text-blue-700">{a}</span>
          </div>
          <input
            type="range"
            min={-2}
            max={2}
            step={1}
            value={a}
            onChange={(e) => {
              const v = Number(e.target.value);
              setA(v === 0 ? 1 : v);
            }}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>b</span>
            <span className="font-mono tabular-nums text-blue-700">{b}</span>
          </div>
          <input
            type="range"
            min={-6}
            max={6}
            step={1}
            value={b}
            onChange={(e) => setB(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
        <label className="block space-y-1">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>c</span>
            <span className="font-mono tabular-nums text-blue-700">{c}</span>
          </div>
          <input
            type="range"
            min={-5}
            max={5}
            step={1}
            value={c}
            onChange={(e) => setC(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 flex flex-col items-center">
        <svg viewBox="0 0 320 220" className="w-full max-w-[360px] h-52 bg-white rounded border border-slate-200">
          <line x1="10" y1="115" x2="310" y2="115" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="160" y1="10" x2="160" y2="210" stroke="#94a3b8" strokeWidth="1.5" />
          <polyline fill="none" stroke="#1d4ed8" strokeWidth="2.5" points={points.join(" ")} />
          <circle cx={toSvgX(x0)} cy={toSvgY(y0)} r="4.5" fill="#d97706" />
        </svg>
        <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-mono tabular-nums text-slate-700">
          <span>D = b² - 4ac = <strong className="text-blue-700">{D}</strong></span>
          <span>Uchi: ({x0.toFixed(1)}; {y0.toFixed(1)})</span>
          <span>{D > 0 ? "2 ta ildiz" : D === 0 ? "1 ta ildiz" : "Haqiqiy ildiz yo'q"}</span>
        </div>
      </div>
    </div>
  );
}

function PythagorasSim() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const c = Math.sqrt(a * a + b * b);

  const scale = 16;
  const originX = 60;
  const originY = 185;
  const pAx = originX;
  const pAy = originY - a * scale;
  const pBx = originX + b * scale;
  const pBy = originY;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>1-katet (a)</span>
            <span className="font-mono tabular-nums text-blue-700">{a} sm</span>
          </div>
          <input
            type="range"
            min={2}
            max={9}
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>2-katet (b)</span>
            <span className="font-mono tabular-nums text-blue-700">{b} sm</span>
          </div>
          <input
            type="range"
            min={2}
            max={12}
            value={b}
            onChange={(e) => setB(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 flex flex-col items-center">
        <svg viewBox="0 0 320 210" className="w-full max-w-[360px] h-48 bg-white rounded border border-slate-200">
          <polygon
            points={`${originX},${originY} ${pAx},${pAy} ${pBx},${pBy}`}
            fill="#eff6ff"
            stroke="#1d4ed8"
            strokeWidth="2.5"
          />
          <rect x={originX} y={originY - 12} width="12" height="12" fill="none" stroke="#64748b" strokeWidth="1.5" />
          <text x={originX - 24} y={(originY + pAy) / 2} className="text-[11px] fill-slate-700 font-mono">
            a={a}
          </text>
          <text x={(originX + pBx) / 2 - 10} y={originY + 15} className="text-[11px] fill-slate-700 font-mono">
            b={b}
          </text>
          <text x={(pAx + pBx) / 2 + 6} y={(pAy + pBy) / 2 - 4} className="text-[11px] fill-blue-700 font-mono font-semibold">
            c={c.toFixed(2).replace(/\.00$/, "")}
          </text>
        </svg>
        <div className="mt-2.5 text-xs font-mono tabular-nums text-slate-700">
          c = √({a}² + {b}²) = √{a * a + b * b} ≈ <strong className="text-blue-700">{c.toFixed(2)} sm</strong>
        </div>
      </div>
    </div>
  );
}

function ProgressionSim() {
  const [first, setFirst] = useState(2);
  const [diff, setDiff] = useState(3);
  const terms = Array.from({ length: 6 }, (_, i) => first + i * diff);
  const maxVal = Math.max(...terms, 1);
  const sum = terms.reduce((acc, v) => acc + v, 0);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>Birinchi had (a₁)</span>
            <span className="font-mono tabular-nums text-blue-700">{first}</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            value={first}
            onChange={(e) => setFirst(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>Qadam / ayirma (d)</span>
            <span className="font-mono tabular-nums text-blue-700">+{diff}</span>
          </div>
          <input
            type="range"
            min={1}
            max={8}
            value={diff}
            onChange={(e) => setDiff(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </label>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
        <div className="flex items-end gap-2 h-32 pt-4">
          {terms.map((val, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
              <span className="text-[11px] font-mono tabular-nums text-slate-700">{val}</span>
              <div
                className="w-full bg-blue-600 rounded-t transition-all duration-200"
                style={{ height: `${Math.max((val / maxVal) * 84, 12)}%` }}
              />
              <span className="text-[10px] font-mono text-slate-500">a{idx + 1}</span>
            </div>
          ))}
        </div>
        <div className="text-xs font-mono tabular-nums text-slate-700 pt-1 border-t border-slate-200 flex justify-between">
          <span>6 ta had yig'indisi (S₆):</span>
          <strong className="text-blue-700">{sum}</strong>
        </div>
      </div>
    </div>
  );
}

function UnitCircleSim() {
  const [deg, setDeg] = useState(45);
  const rad = (deg * Math.PI) / 180;
  const cosVal = Math.cos(rad);
  const sinVal = Math.sin(rad);

  const cx = 110;
  const cy = 110;
  const r = 78;
  const px = cx + cosVal * r;
  const py = cy - sinVal * r;

  return (
    <div className="space-y-4">
      <label className="block space-y-1.5">
        <div className="flex justify-between text-xs font-medium text-slate-700">
          <span>Burchak (α)</span>
          <span className="font-mono tabular-nums text-blue-700">{deg}°</span>
        </div>
        <input
          type="range"
          min={0}
          max={360}
          step={15}
          value={deg}
          onChange={(e) => setDeg(Number(e.target.value))}
          className="w-full accent-blue-600 cursor-pointer"
        />
      </label>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row items-center gap-5">
        <svg viewBox="0 0 220 220" className="w-44 h-44 bg-white rounded border border-slate-200 shrink-0">
          <line x1="10" y1={cy} x2="210" y2={cy} stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1={cx} y1="10" x2={cx} y2="210" stroke="#cbd5e1" strokeWidth="1.5" />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1={cx} y1={cy} x2={px} y2={cy} stroke="#059669" strokeWidth="2.5" />
          <line x1={px} y1={cy} x2={px} y2={py} stroke="#d97706" strokeWidth="2.5" />
          <line x1={cx} y1={cy} x2={px} y2={py} stroke="#1d4ed8" strokeWidth="2" />
          <circle cx={px} cy={py} r="4.5" fill="#1d4ed8" />
        </svg>
        <div className="space-y-2 text-xs font-mono tabular-nums w-full">
          <div className="p-2.5 bg-white border border-slate-200 rounded flex justify-between">
            <span className="text-emerald-700">cos({deg}°) [x]</span>
            <strong>{cosVal.toFixed(3)}</strong>
          </div>
          <div className="p-2.5 bg-white border border-slate-200 rounded flex justify-between">
            <span className="text-amber-700">sin({deg}°) [y]</span>
            <strong>{sinVal.toFixed(3)}</strong>
          </div>
          <div className="p-2.5 bg-white border border-slate-200 rounded flex justify-between">
            <span className="text-slate-600">sin²α + cos²α</span>
            <strong className="text-blue-700">1.000</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

function DerivativeTangentSim() {
  const [x0, setX0] = useState(1);
  const y0 = 0.25 * x0 * x0;
  const slope = 0.5 * x0;

  const toSvgX = (x: number) => 160 + x * 24;
  const toSvgY = (y: number) => 170 - y * 24;

  const curvePoints: string[] = [];
  for (let x = -5; x <= 5; x += 0.25) {
    curvePoints.push(`${toSvgX(x).toFixed(1)},${toSvgY(0.25 * x * x).toFixed(1)}`);
  }

  const tx1 = x0 - 2.5;
  const tx2 = x0 + 2.5;
  const ty1 = y0 + slope * (tx1 - x0);
  const ty2 = y0 + slope * (tx2 - x0);

  return (
    <div className="space-y-4">
      <label className="block space-y-1.5">
        <div className="flex justify-between text-xs font-medium text-slate-700">
          <span>Urinish nuqtasi (x₀)</span>
          <span className="font-mono tabular-nums text-blue-700">{x0}</span>
        </div>
        <input
          type="range"
          min={-3}
          max={3}
          step={0.5}
          value={x0}
          onChange={(e) => setX0(Number(e.target.value))}
          className="w-full accent-blue-600 cursor-pointer"
        />
      </label>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 flex flex-col items-center">
        <svg viewBox="0 0 320 200" className="w-full max-w-[360px] h-48 bg-white rounded border border-slate-200">
          <line x1="10" y1="170" x2="310" y2="170" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="160" y1="10" x2="160" y2="190" stroke="#94a3b8" strokeWidth="1.5" />
          <polyline fill="none" stroke="#1d4ed8" strokeWidth="2.5" points={curvePoints.join(" ")} />
          <line
            x1={toSvgX(tx1)}
            y1={toSvgY(ty1)}
            x2={toSvgX(tx2)}
            y2={toSvgY(ty2)}
            stroke="#d97706"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <circle cx={toSvgX(x0)} cy={toSvgY(y0)} r="4.5" fill="#d97706" />
        </svg>
        <div className="mt-2.5 text-xs font-mono tabular-nums text-slate-700">
          f(x) = 0.25x² · f'({x0}) = <strong className="text-amber-700">{slope.toFixed(2)}</strong> (urinma qiyaligi)
        </div>
      </div>
    </div>
  );
}
