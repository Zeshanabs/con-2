"use client";
import { useId, useState } from "react";
import { formatPKR } from "@/lib/format";

/**
 * Mortgage / instalment calculator (sale listings) or move-in cost (rentals).
 * Default bank rate is a placeholder — update DEFAULT_RATE to the current KIBOR-linked rate.
 */
const DEFAULT_RATE = 13;

export function PaymentCalculator({ price, purpose }: { price: number; purpose: "sale" | "rent" }) {
  const uid = useId();
  const [mode, setMode] = useState<"bank" | "instalment">("bank");
  const [down, setDown] = useState(30);
  const [years, setYears] = useState(15);
  const [rate, setRate] = useState(DEFAULT_RATE);
  const [months, setMonths] = useState(24);

  if (purpose === "rent") {
    const rows: [string, number][] = [["First month rent", price], ["Security deposit (2 months)*", price * 2], ["Agreement & stamp paper*", 5000]];
    return (
      <div>
        <h2 className="text-xl">Move-in cost</h2>
        <ul className="mt-4 divide-y divide-line text-sm">
          {rows.map(([k, v]) => (
            <li key={k} className="flex justify-between py-2.5"><span className="text-navy/65">{k}</span><span className="font-semibold">{formatPKR(v)}</span></li>
          ))}
          <li className="flex justify-between py-3 text-base"><span className="font-semibold">Total to move in</span><span className="font-serif text-xl text-bronze">{formatPKR(rows.reduce((a, [, v]) => a + v, 0))}</span></li>
        </ul>
        <p className="mt-2 text-[11.5px] text-navy/45">* Typical terms; final terms agreed with the owner.</p>
      </div>
    );
  }

  const principal = price * (1 - down / 100);
  const r = rate / 100 / 12;
  const n = years * 12;
  const emi = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const instalment = principal / months;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl">Payment calculator</h2>
        <div role="tablist" aria-label="Payment type" className="flex rounded-full bg-ivory p-1 text-[12px] font-semibold">
          {(["bank", "instalment"] as const).map((m) => (
            <button key={m} role="tab" aria-selected={mode === m} type="button" onClick={() => setMode(m)} className={`rounded-full px-3 py-1.5 transition ${mode === m ? "bg-navy text-white" : "text-navy/65"}`}>
              {m === "bank" ? "Bank mortgage" : "Developer instalments"}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-5 grid gap-6 md:grid-cols-[1fr_.9fr]">
        <div className="space-y-5">
          <Slider id={`${uid}-down`} label="Down payment" value={down} set={setDown} min={10} max={80} step={5} fmt={(v) => `${v}% · ${formatPKR((price * v) / 100)}`} />
          {mode === "bank" ? (
            <>
              <Slider id={`${uid}-years`} label="Tenure" value={years} set={setYears} min={3} max={25} step={1} fmt={(v) => `${v} years`} />
              <Slider id={`${uid}-rate`} label="Interest rate (p.a.)" value={rate} set={setRate} min={5} max={25} step={0.5} fmt={(v) => `${v}%`} />
            </>
          ) : (
            <Slider id={`${uid}-months`} label="Instalment period" value={months} set={setMonths} min={6} max={60} step={6} fmt={(v) => `${v} months`} />
          )}
        </div>
        <div className="flex flex-col justify-center rounded-card bg-navy p-6 text-white">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-300">{mode === "bank" ? "Estimated monthly EMI" : "Monthly instalment"}</p>
          <p className="mt-2 font-serif text-3xl" aria-live="polite">{formatPKR(mode === "bank" ? emi : instalment)}</p>
          <p className="mt-3 text-[12.5px] text-white/65">
            Financed amount {formatPKR(principal)}
            {mode === "bank" ? ` · total interest ${formatPKR(emi * n - principal)}` : " · 0% markup"}
          </p>
          <p className="mt-3 text-[11px] text-white/45">Indicative only. Actual terms depend on your bank / developer.</p>
        </div>
      </div>
    </div>
  );
}

function Slider({ id, label, value, set, min, max, step, fmt }: { id: string; label: string; value: number; set: (v: number) => void; min: number; max: number; step: number; fmt: (v: number) => string }) {
return (
  <div>
    <div className="flex justify-between text-sm">
      <label htmlFor={id} className="text-navy/65">{label}</label>
      <span className="font-semibold">{fmt(value)}</span>
    </div>
    <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} className="mt-2 w-full" style={{ accentColor: "#AA784E" }} />
  </div>
)
}
