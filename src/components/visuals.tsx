import Reveal from "./Reveal";

/* Project visuals: small, honest UI renderings of what each system does.
   Numbers that aren't real measurements are labelled "illustrative". */

const boxes = [
  { label: "egg", score: "0.91", top: "14%", left: "8%", w: "30%", h: "30%" },
  { label: "spinach", score: "0.74", top: "12%", left: "56%", w: "36%", h: "34%" },
  { label: "milk", score: "0.88", top: "56%", left: "10%", w: "24%", h: "36%" },
  { label: "tomato", score: "0.82", top: "60%", left: "52%", w: "24%", h: "28%" },
];

/** Stylised fridge shelf with detection boxes drawing in, then the recipe. */
export function DetectionMock({ compact = false }: { compact?: boolean }) {
  return (
    <Reveal className="w-full">
      <div className="rounded-2xl bg-white/90 p-3 shadow-[var(--shadow-lift)] backdrop-blur">
        <div className="mb-2 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
          <span>fridge.jpg</span>
          <span>{compact ? "Stage 1" : "Stage 1 · DINOv3 + SigLIP 2"}</span>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-b from-[#eef3f6] to-[#dde6ec]">
          {/* shelves */}
          <div className="absolute inset-x-0 top-1/2 h-1.5 bg-white/80 shadow-sm" />
          {/* items (abstract shapes) */}
          <div className="absolute left-[12%] top-[20%] flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-9 w-7 rounded-[50%] bg-[#fff8ec] shadow-[inset_-3px_-4px_0_rgba(0,0,0,0.06)]" />
            ))}
          </div>
          <div className="absolute left-[60%] top-[18%] h-[26%] w-[30%] rounded-[40%_60%_45%_55%] bg-gradient-to-br from-[#6fcf5b] to-[#2f8f3f]" />
          <div className="absolute left-[14%] top-[58%] h-[32%] w-[16%] rounded-md bg-gradient-to-b from-white to-[#e9eef5] shadow-md">
            <div className="mx-auto mt-[18%] h-2 w-3/4 rounded-full bg-[#3b82f6]" />
          </div>
          <div className="absolute left-[56%] top-[64%] flex gap-1">
            <span className="h-8 w-8 rounded-full bg-gradient-to-br from-[#ff7a59] to-[#e4472b]" />
            <span className="mt-2 h-6 w-6 rounded-full bg-gradient-to-br from-[#ff7a59] to-[#e4472b]" />
          </div>
          {/* detection boxes */}
          {boxes.map((b, i) => (
            <div
              key={b.label}
              className="absolute rounded-md border-2 border-[#0b0d12] opacity-0 group-data-[shown=true]/reveal:box-in"
              style={{ top: b.top, left: b.left, width: b.w, height: b.h, animationDelay: `${0.15 + i * 0.18}s` }}
            >
              <span className="absolute -top-[1px] left-[-2px] -translate-y-full rounded-t-[4px] bg-[#0b0d12] px-1.5 py-0.5 font-mono text-[9px] leading-none text-white">
                {b.label} {b.score}
              </span>
            </div>
          ))}
        </div>
        {!compact && (
          <div
            className="mt-3 rounded-xl border border-line bg-white px-3 py-2.5 opacity-0 group-data-[shown=true]/reveal:box-in"
            style={{ animationDelay: "1s" }}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
              Stage 2 · GPT-2, best of 8
            </p>
            <p className="mt-1 text-sm font-semibold text-foreground">Spinach &amp; Tomato Frittata</p>
            <p className="text-xs text-subtle">uses 4 / 4 detected · 0 not detected</p>
          </div>
        )}
        <p className="mt-2 px-1 text-[10px] text-subtle">Illustrative output</p>
      </div>
    </Reveal>
  );
}

/** Before/after runtime bars for the Databricks scoring pipeline (real numbers). */
export function RuntimeMock() {
  const rows = [
    { label: "Before", value: "848 s", width: "100%", tone: "bg-[#0b0d12]/15" },
    { label: "After", value: "40 s", width: `${(40 / 848) * 100}%`, tone: "bg-[#0b0d12]" },
  ];
  return (
    <Reveal className="w-full">
      <div className="rounded-2xl bg-white/90 p-4 shadow-[var(--shadow-lift)] backdrop-blur">
        <div className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
          <span>Runtime</span>
          <span>44 GB store</span>
        </div>
        <p className="mt-2 font-display text-5xl font-extrabold tracking-[-0.04em] text-foreground">
          21× <span className="text-2xl font-bold tracking-tight">faster</span>
        </p>
        <div className="mt-4 space-y-2.5">
          {rows.map((r, i) => (
            <div key={r.label} className="grid grid-cols-[48px_1fr_48px] items-center gap-2 font-mono text-xs">
              <span className="text-subtle">{r.label}</span>
              <div className="h-3 overflow-hidden rounded-full bg-surface">
                <div
                  className={`h-full rounded-full ${r.tone} origin-left [transform:scaleX(0)] group-data-[shown=true]/reveal:bar-grow`}
                  style={{ width: r.width, minWidth: "6px", animationDelay: `${0.2 + i * 0.35}s` }}
                />
              </div>
              <span className="text-right text-foreground">{r.value}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 rounded-lg bg-surface px-2.5 py-2 font-mono text-[11px] leading-snug text-muted">
          root cause: <span className="text-foreground">lpad()</span> blocked Parquet predicate pushdown
        </p>
      </div>
    </Reveal>
  );
}

/** Big-number tile for the hero collage. */
export function StatTile({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-white/90 px-4 py-3 shadow-[var(--shadow-lift)] backdrop-blur">
      <p className="font-display text-3xl font-extrabold tracking-[-0.04em] text-foreground">{value}</p>
      <p className="mt-0.5 text-xs leading-snug text-muted">{label}</p>
    </div>
  );
}
