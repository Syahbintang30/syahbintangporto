// Recreated UI for client systems under NDA (sample data — real client data is never shown).
// Each mockup is designed on a fixed 1000×625 canvas and scaled by <ScaledMock>.

const I = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Dot({ c }: { c: string }) {
  return <span className={`inline-block size-1.5 rounded-full ${c}`} />;
}

function Pill({ tone, children }: { tone: "ok" | "warn" | "info" | "muted" | "bad"; children: React.ReactNode }) {
  const t = {
    ok: "bg-emerald-400/10 text-emerald-300",
    warn: "bg-amber-400/10 text-amber-300",
    info: "bg-sky-400/10 text-sky-300",
    muted: "bg-white/[0.06] text-neutral-400",
    bad: "bg-rose-400/10 text-rose-300",
  }[tone];
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${t}`}>{children}</span>;
}

function Side({ brand, mark, items, active }: { brand: string; mark: React.ReactNode; items: string[]; active: number }) {
  return (
    <aside className="flex w-[168px] shrink-0 flex-col border-r border-white/[0.06] bg-[#0b0c0f] p-3">
      <div className="flex items-center gap-2 px-1.5 py-1">
        <span className="grid size-6 place-items-center rounded-md bg-white/[0.08] text-neutral-200">{mark}</span>
        <span className="text-[12px] font-semibold text-neutral-100">{brand}</span>
      </div>
      <nav className="mt-4 space-y-0.5">
        {items.map((it, i) => (
          <div
            key={it}
            className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[11px] ${
              i === active ? "bg-white/[0.07] text-neutral-100" : "text-neutral-500"
            }`}
          >
            <span className={`size-1.5 rounded-sm ${i === active ? "bg-neutral-200" : "bg-neutral-700"}`} />
            {it}
          </div>
        ))}
      </nav>
      <div className="mt-auto flex items-center gap-2 rounded-md border border-white/[0.06] p-2">
        <span className="grid size-6 place-items-center rounded-full bg-white/10 text-[9px] text-neutral-300">AD</span>
        <span className="leading-tight">
          <span className="block text-[10px] text-neutral-300">Admin</span>
          <span className="block text-[9px] text-neutral-600">Head office</span>
        </span>
      </div>
    </aside>
  );
}

function Top({ title, crumb, right }: { title: string; crumb: string; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
      <div>
        <p className="text-[10px] text-neutral-600">{crumb}</p>
        <p className="text-[14px] font-semibold text-neutral-100">{title}</p>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex h-7 w-44 items-center gap-2 rounded-md border border-white/[0.06] bg-white/[0.02] px-2 text-[10px] text-neutral-600">
          <svg width="11" height="11" viewBox="0 0 24 24"><circle {...I} cx="11" cy="11" r="6" /><path {...I} d="M20 20l-4-4" /></svg>
          Search…
          <span className="ml-auto rounded border border-white/10 px-1 text-[9px]">⌘K</span>
        </div>
        {right}
      </div>
    </div>
  );
}

function Stat({ label, value, delta, tone = "ok" }: { label: string; value: string; delta?: string; tone?: "ok" | "bad" | "muted" }) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
      <p className="text-[10px] text-neutral-500">{label}</p>
      <p className="mt-1 text-[18px] font-semibold tracking-tight text-neutral-100">{value}</p>
      {delta && (
        <p className={`mt-0.5 text-[10px] ${tone === "ok" ? "text-emerald-400" : tone === "bad" ? "text-rose-400" : "text-neutral-500"}`}>{delta}</p>
      )}
    </div>
  );
}

/* ───────────────────────── 1. Manufacturing ERP ───────────────────────── */

function ErpMock() {
  const bars = [42, 55, 48, 63, 58, 71, 66, 74, 69, 82, 77, 88];
  const pos = [
    ["PO-26-0418", "PT Baja Prima", "Rp 214.500.000", "Approved", "ok"],
    ["PO-26-0417", "CV Kemas Jaya", "Rp 38.200.000", "Waiting L2", "warn"],
    ["PO-26-0416", "PT Kimia Nusa", "Rp 96.750.000", "Received", "info"],
    ["PO-26-0415", "PT Logam Mas", "Rp 152.000.000", "Approved", "ok"],
  ] as const;
  return (
    <div className="flex h-full bg-[#0e0f12] text-neutral-300">
      <Side
        brand="Atlas ERP"
        mark={<svg width="13" height="13" viewBox="0 0 24 24"><rect {...I} x="4" y="4" width="7" height="7" rx="1.5" /><rect {...I} x="13" y="4" width="7" height="7" rx="1.5" /><rect {...I} x="4" y="13" width="7" height="7" rx="1.5" /><path {...I} d="M16.5 13v7M13 16.5h7" /></svg>}
        items={["Dashboard", "Inventory", "Procurement", "Production", "Sales", "Finance", "Reports", "Settings"]}
        active={0}
      />
      <main className="flex min-w-0 flex-1 flex-col">
        <Top
          title="Operations overview"
          crumb="Plant 1 · Cikarang"
          right={<span className="rounded-md bg-sky-400/90 px-2.5 py-1.5 text-[10px] font-semibold text-black">+ New PR</span>}
        />
        <div className="grid grid-cols-4 gap-3 px-5 pt-4">
          <Stat label="Stock value" value="Rp 4,82 M" delta="+3.1% vs last month" />
          <Stat label="Open purchase orders" value="37" delta="9 need approval" tone="muted" />
          <Stat label="Work orders running" value="12" delta="2 behind schedule" tone="bad" />
          <Stat label="Receivables due" value="Rp 1,26 M" delta="−8.4% overdue" />
        </div>
        <div className="grid grid-cols-[1.35fr_1fr] gap-3 px-5 py-3">
          <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-medium text-neutral-200">Production output</p>
              <p className="text-[10px] text-neutral-600">units / month</p>
            </div>
            <div className="mt-3 flex h-[120px] items-end gap-2">
              {bars.map((h, i) => (
                <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <div
                    className={`w-full rounded-t-[3px] ${i === bars.length - 1 ? "bg-sky-400" : "bg-white/[0.12]"}`}
                    style={{ height: `${h}%` }}
                  />
                  <span className="text-[8px] text-neutral-600">{["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][i]}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-3 text-[10px]">
              {[["Raw material", "62%"], ["WIP", "21%"], ["Finished goods", "17%"]].map(([k, v]) => (
                <div key={k}>
                  <p className="text-neutral-600">{k}</p>
                  <p className="mt-0.5 font-medium text-neutral-200">{v}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
            <p className="text-[11px] font-medium text-neutral-200">Low stock</p>
            <div className="mt-2 space-y-2.5">
              {[["Steel coil 1.2mm", 18], ["Packaging box L", 34], ["Resin PP-H", 9], ["Label roll 80mm", 46]].map(([n, p]) => (
                <div key={n as string}>
                  <div className="flex justify-between text-[10px]">
                    <span className="text-neutral-400">{n}</span>
                    <span className="text-neutral-500">{p}%</span>
                  </div>
                  <div className="mt-1 h-1 rounded-full bg-white/[0.06]">
                    <div className={`h-1 rounded-full ${(p as number) < 20 ? "bg-rose-400" : "bg-amber-300"}`} style={{ width: `${p}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-5 overflow-hidden rounded-lg border border-white/[0.06]">
          <div className="grid grid-cols-[1fr_1.4fr_1.2fr_0.9fr] bg-white/[0.03] px-3 py-1.5 text-[9px] uppercase tracking-wider text-neutral-600">
            <span>PO number</span><span>Supplier</span><span>Amount</span><span>Status</span>
          </div>
          {pos.map(([no, sup, amt, st, tone]) => (
            <div key={no} className="grid grid-cols-[1fr_1.4fr_1.2fr_0.9fr] items-center border-t border-white/[0.04] px-3 py-1.5 text-[10px]">
              <span className="font-mono text-neutral-300">{no}</span>
              <span className="text-neutral-400">{sup}</span>
              <span className="text-neutral-300">{amt}</span>
              <span><Pill tone={tone}>{st}</Pill></span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

/* ───────────────────────── 2. HRIS & Payroll ───────────────────────── */

function HrisMock() {
  const week = [
    [92, 95, 94, 90, 88],
    [96, 97, 93, 95, 91],
    [89, 94, 96, 97, 93],
    [95, 93, 91, 96, 94],
  ];
  const leaves = [
    ["RA", "Rina Ayu", "Annual leave · 3 days", "Finance"],
    ["DP", "Dimas Pratama", "Sick leave · 1 day", "Warehouse"],
    ["SK", "Sari Kusuma", "Annual leave · 2 days", "Sales"],
    ["BH", "Budi Hartono", "Overtime · 4 hrs", "Production"],
  ];
  return (
    <div className="flex h-full bg-[#0e0f12] text-neutral-300">
      <Side
        brand="Peopleflow"
        mark={<svg width="13" height="13" viewBox="0 0 24 24"><circle {...I} cx="9" cy="8" r="3" /><path {...I} d="M3.5 19a5.5 5.5 0 0 1 11 0M16 7h4.5M16 11h4.5" /></svg>}
        items={["Overview", "Employees", "Attendance", "Leave & overtime", "Payroll", "Reports", "Branches"]}
        active={4}
      />
      <main className="flex min-w-0 flex-1 flex-col">
        <Top
          title="Payroll · November 2026"
          crumb="All branches"
          right={<span className="rounded-md bg-violet-400/90 px-2.5 py-1.5 text-[10px] font-semibold text-black">Run payroll</span>}
        />
        <div className="grid grid-cols-4 gap-3 px-5 pt-4">
          <Stat label="Active employees" value="412" delta="+6 this month" />
          <Stat label="Present today" value="386" delta="93.7% attendance" />
          <Stat label="Pending approvals" value="14" delta="leave & overtime" tone="muted" />
          <Stat label="Gross payroll" value="Rp 2,31 M" delta="+1.8% vs October" tone="muted" />
        </div>
        <div className="grid flex-1 grid-cols-[1fr_1fr] gap-3 px-5 py-4">
          <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
            <p className="text-[11px] font-medium text-neutral-200">Payroll breakdown</p>
            <div className="mt-3 flex h-3 overflow-hidden rounded-full">
              <div className="w-[72%] bg-violet-400" />
              <div className="w-[11%] bg-violet-300/60" />
              <div className="w-[9%] bg-sky-300/60" />
              <div className="w-[8%] bg-white/20" />
            </div>
            <div className="mt-3 space-y-2 text-[10px]">
              {[
                ["bg-violet-400", "Base salary", "Rp 1.663.200.000"],
                ["bg-violet-300/60", "Allowances & overtime", "Rp 254.100.000"],
                ["bg-sky-300/60", "BPJS (company)", "Rp 207.900.000"],
                ["bg-white/20", "PPh 21 withheld", "Rp 184.800.000"],
              ].map(([c, k, v]) => (
                <div key={k} className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-neutral-400"><Dot c={c} />{k}</span>
                  <span className="text-neutral-200">{v}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-white/[0.06] pt-3">
              <p className="text-[10px] text-neutral-500">Attendance rate · last 4 weeks</p>
              <div className="mt-2 grid grid-cols-5 gap-1">
                {week.flat().map((v, i) => (
                  <div key={i} className="h-4 rounded-[3px] bg-violet-400" style={{ opacity: (v - 84) / 14 }} />
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-medium text-neutral-200">Waiting for your approval</p>
              <Pill tone="warn">14</Pill>
            </div>
            <div className="mt-2 divide-y divide-white/[0.05]">
              {leaves.map(([ini, name, what, dept]) => (
                <div key={name} className="flex items-center gap-2.5 py-2">
                  <span className="grid size-7 place-items-center rounded-full bg-white/[0.08] text-[9px] font-medium text-neutral-300">{ini}</span>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block text-[11px] text-neutral-200">{name}</span>
                    <span className="block text-[9px] text-neutral-500">{what} · {dept}</span>
                  </span>
                  <span className="rounded-md border border-white/10 px-2 py-1 text-[9px] text-neutral-400">Decline</span>
                  <span className="rounded-md bg-white/90 px-2 py-1 text-[9px] font-medium text-black">Approve</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/* ───────────────────────── 3. Solana program & dApp ───────────────────────── */

function SolanaMock() {
  const txs = [
    ["4xQ9…pL2e", "Deposit", "+12.50 SOL", "Finalized", "2s"],
    ["9mTa…Wc71", "Mint receipt", "1 NFT", "Finalized", "41s"],
    ["2bRk…uH0d", "Withdraw", "−3.00 SOL", "Confirmed", "3m"],
    ["7nVe…qS9x", "Update config", "0 SOL", "Finalized", "12m"],
  ];
  return (
    <div className="relative h-full overflow-hidden bg-[#0b0b10] text-neutral-300">
      <div className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-[#9945FF]/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 size-72 rounded-full bg-[#14F195]/15 blur-3xl" />
      <header className="relative flex items-center justify-between border-b border-white/[0.06] px-6 py-3">
        <div className="flex items-center gap-2">
          <span className="grid size-6 place-items-center rounded-md bg-gradient-to-br from-[#9945FF] to-[#14F195] text-[11px] font-bold text-black">V</span>
          <span className="text-[13px] font-semibold text-neutral-100">Vaultr</span>
          <span className="ml-3 flex gap-4 text-[11px] text-neutral-500">
            <span className="text-neutral-100">Vault</span><span>Receipts</span><span>Activity</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Pill tone="warn">Devnet</Pill>
          <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] text-neutral-200">
            <Dot c="bg-[#14F195]" /> 7xKX…9fQa
          </span>
        </div>
      </header>
      <div className="relative grid grid-cols-[1fr_1.1fr] gap-4 p-6">
        <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 backdrop-blur">
          <p className="text-[10px] text-neutral-500">Your vault balance</p>
          <p className="mt-1 text-[30px] font-semibold tracking-tight text-neutral-50">248.75 <span className="text-[14px] text-neutral-500">SOL</span></p>
          <p className="text-[10px] text-neutral-500">≈ program account 5Hd2…mQ8r</p>
          <div className="mt-4 flex rounded-lg bg-white/[0.04] p-1 text-[10px]">
            <span className="flex-1 rounded-md bg-white/[0.1] py-1.5 text-center text-neutral-100">Deposit</span>
            <span className="flex-1 py-1.5 text-center text-neutral-500">Withdraw</span>
          </div>
          <div className="mt-3 rounded-lg border border-white/[0.08] bg-black/30 p-3">
            <p className="text-[9px] text-neutral-500">Amount</p>
            <div className="mt-1 flex items-end justify-between">
              <span className="text-[22px] font-semibold text-neutral-100">12.50</span>
              <span className="mb-1 rounded-md bg-white/[0.06] px-2 py-0.5 text-[10px] text-neutral-300">SOL · Max</span>
            </div>
          </div>
          <div className="mt-3 space-y-1 text-[10px]">
            <div className="flex justify-between text-neutral-500"><span>Network fee</span><span>0.000005 SOL</span></div>
            <div className="flex justify-between text-neutral-500"><span>Receipt NFT</span><span>Minted to wallet</span></div>
          </div>
          <div className="mt-4 rounded-lg bg-gradient-to-r from-[#9945FF] to-[#14F195] py-2.5 text-center text-[11px] font-semibold text-black">
            Sign &amp; send transaction
          </div>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <Stat label="Total value locked" value="18.4k SOL" delta="+4.2% 24h" />
            <Stat label="Depositors" value="1,284" delta="+37 today" />
            <Stat label="Avg confirm" value="0.6 s" delta="last 1h" tone="muted" />
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
            <p className="text-[11px] font-medium text-neutral-200">Recent transactions</p>
            <div className="mt-2 divide-y divide-white/[0.05]">
              {txs.map(([sig, kind, amt, st, ago]) => (
                <div key={sig} className="grid grid-cols-[1fr_1fr_0.9fr_0.9fr_0.4fr] items-center py-2 text-[10px]">
                  <span className="font-mono text-neutral-300">{sig}</span>
                  <span className="text-neutral-400">{kind}</span>
                  <span className="text-neutral-200">{amt}</span>
                  <span><Pill tone={st === "Finalized" ? "ok" : "info"}>{st}</Pill></span>
                  <span className="text-right text-neutral-600">{ago}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-black/40 p-3 font-mono text-[9.5px] leading-relaxed text-neutral-500">
            <span className="text-[#14F195]">✓</span> Program log: Instruction: Deposit
            <br />
            <span className="text-[#14F195]">✓</span> vault PDA seeds [&quot;vault&quot;, owner] · bump 254
            <br />
            <span className="text-[#14F195]">✓</span> metadata uri ipfs://bafy…k3q
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── 4. On-chain indexer & API ───────────────────────── */

function IndexerMock() {
  const pts = [38, 44, 41, 52, 49, 58, 63, 57, 66, 71, 68, 76, 81, 74, 83, 88, 85, 92, 89, 95];
  const path = pts.map((v, i) => `${(i / (pts.length - 1)) * 100},${100 - v}`).join(" ");
  const events = [
    ["312,884,019", "Deposit", "4xQ9…pL2e", "3 ms"],
    ["312,884,018", "Transfer", "8kLm…Aa21", "2 ms"],
    ["312,884,018", "MintReceipt", "9mTa…Wc71", "4 ms"],
    ["312,884,017", "Withdraw", "2bRk…uH0d", "3 ms"],
    ["312,884,015", "Transfer", "1cPz…Rt8k", "2 ms"],
  ];
  return (
    <div className="flex h-full flex-col bg-[#0c0d0f] text-neutral-300">
      <header className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="grid size-6 place-items-center rounded-md bg-amber-300/90 text-black">
            <svg width="13" height="13" viewBox="0 0 24 24"><ellipse {...I} cx="12" cy="6" rx="7" ry="2.5" /><path {...I} d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6" /></svg>
          </span>
          <span className="text-[13px] font-semibold text-neutral-100">chainsight</span>
          <span className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[9px] text-neutral-500">indexer v2.4.1</span>
        </div>
        <div className="flex items-center gap-3 text-[10px]">
          {[["RPC", "ok"], ["Postgres", "ok"], ["ClickHouse", "ok"], ["Redis", "ok"]].map(([k]) => (
            <span key={k} className="flex items-center gap-1.5 text-neutral-400"><Dot c="bg-emerald-400" />{k}</span>
          ))}
        </div>
      </header>
      <div className="grid grid-cols-4 gap-3 px-5 pt-4">
        <Stat label="Events / sec" value="2,418" delta="peak 3,902" tone="muted" />
        <Stat label="Slot lag" value="2 slots" delta="≈ 0.8 s behind tip" />
        <Stat label="Rows indexed" value="1.92 B" delta="+48.1 M today" />
        <Stat label="API p95" value="38 ms" delta="cache hit 91%" />
      </div>
      <div className="grid flex-1 grid-cols-[1.4fr_1fr] gap-3 px-5 py-4">
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-medium text-neutral-200">Ingestion throughput</p>
            <div className="flex gap-1 text-[9px]">
              {["1h", "24h", "7d"].map((t, i) => (
                <span key={t} className={`rounded px-1.5 py-0.5 ${i === 1 ? "bg-white/10 text-neutral-200" : "text-neutral-600"}`}>{t}</span>
              ))}
            </div>
          </div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="mt-3 h-[150px] w-full">
            <defs>
              <linearGradient id="ix" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#fcd34d" stopOpacity="0.35" />
                <stop offset="1" stopColor="#fcd34d" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[25, 50, 75].map((y) => (
              <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="white" strokeOpacity="0.05" strokeWidth="0.4" />
            ))}
            <polygon points={`0,100 ${path} 100,100`} fill="url(#ix)" />
            <polyline points={path} fill="none" stroke="#fcd34d" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="mt-2 rounded-md border border-white/[0.06] bg-black/40 p-2.5 font-mono text-[9.5px] leading-relaxed">
            <span className="text-neutral-600">-- clickhouse · 212 ms · 1.4B rows scanned</span>
            <br />
            <span className="text-sky-300">SELECT</span> <span className="text-neutral-300">toStartOfHour(ts) h, count() events</span>
            <br />
            <span className="text-sky-300">FROM</span> <span className="text-neutral-300">program_events</span> <span className="text-sky-300">WHERE</span> <span className="text-neutral-300">ts &gt; now() - INTERVAL 1 DAY</span>
          </div>
        </div>
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-medium text-neutral-200">Live events</p>
            <span className="flex items-center gap-1.5 text-[9px] text-emerald-400"><Dot c="bg-emerald-400" />streaming</span>
          </div>
          <div className="mt-2 divide-y divide-white/[0.05]">
            {events.map(([slot, kind, sig, ms], i) => (
              <div key={i} className="py-1.5 text-[10px]">
                <div className="flex justify-between">
                  <span className="text-neutral-200">{kind}</span>
                  <span className="text-neutral-600">{ms}</span>
                </div>
                <div className="flex justify-between font-mono text-[9px] text-neutral-500">
                  <span>slot {slot}</span>
                  <span>{sig}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 rounded-md bg-white/[0.03] p-2 font-mono text-[9px] text-neutral-500">
            GET /v1/accounts/7xKX…/history <span className="text-emerald-400">200</span> · 21ms
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── 5. POS & inventory ───────────────────────── */

function PosMock() {
  const products = [
    ["Kopi Susu Aren", "Rp 22.000", "bg-amber-200/80"],
    ["Americano", "Rp 18.000", "bg-stone-300/70"],
    ["Matcha Latte", "Rp 28.000", "bg-lime-200/70"],
    ["Croissant", "Rp 24.000", "bg-orange-200/70"],
    ["Roti Bakar", "Rp 20.000", "bg-yellow-200/70"],
    ["Teh Tarik", "Rp 16.000", "bg-rose-200/60"],
    ["Mineral 600ml", "Rp 7.000", "bg-sky-200/60"],
    ["Brownies", "Rp 19.000", "bg-stone-400/70"],
  ];
  const cart = [
    ["Kopi Susu Aren", 2, "Rp 44.000"],
    ["Croissant", 2, "Rp 48.000"],
    ["Matcha Latte", 1, "Rp 28.000"],
    ["Brownies", 3, "Rp 57.000"],
  ] as const;
  return (
    <div className="flex h-full bg-[#0e0f12] text-neutral-300">
      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
          <div className="flex items-center gap-3">
            <span className="text-[13px] font-semibold text-neutral-100">Kasir</span>
            <span className="flex items-center gap-1.5 rounded-md border border-white/[0.08] px-2 py-1 text-[10px] text-neutral-300">
              Outlet: Margonda <span className="text-neutral-600">▾</span>
            </span>
            <Pill tone="ok">Shift open · 08:00</Pill>
          </div>
          <div className="flex h-7 w-56 items-center rounded-md border border-white/[0.06] bg-white/[0.02] px-2 text-[10px] text-neutral-600">
            Scan barcode or search product…
          </div>
        </header>
        <div className="flex gap-1.5 px-5 pt-3 text-[10px]">
          {["All", "Coffee", "Non-coffee", "Bakery", "Snacks"].map((c, i) => (
            <span key={c} className={`rounded-full px-3 py-1 ${i === 0 ? "bg-white text-black" : "bg-white/[0.05] text-neutral-400"}`}>{c}</span>
          ))}
        </div>
        <div className="grid flex-1 grid-cols-4 gap-3 p-5">
          {products.map(([n, p, c], i) => (
            <div key={n} className={`flex flex-col rounded-xl border p-2.5 ${i === 0 ? "border-orange-300/50 bg-orange-300/[0.06]" : "border-white/[0.06] bg-white/[0.02]"}`}>
              <div className={`h-[62px] rounded-lg ${c} opacity-80`} />
              <p className="mt-2 text-[11px] text-neutral-200">{n}</p>
              <div className="mt-auto flex items-center justify-between pt-1">
                <span className="text-[10px] text-neutral-400">{p}</span>
                <span className="text-[9px] text-neutral-600">stock {[48, 52, 21, 14, 30, 64, 120, 9][i]}</span>
              </div>
            </div>
          ))}
        </div>
      </main>
      <aside className="flex w-[290px] shrink-0 flex-col border-l border-white/[0.06] bg-[#0b0c0f] p-4">
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-semibold text-neutral-100">Order #A-1047</p>
          <span className="text-[10px] text-neutral-500">Dine in</span>
        </div>
        <div className="mt-3 flex-1 space-y-2.5">
          {cart.map(([n, q, t]) => (
            <div key={n} className="flex items-center gap-2 text-[11px]">
              <span className="grid size-6 place-items-center rounded-md bg-white/[0.06] text-[10px] text-neutral-300">{q}×</span>
              <span className="flex-1 text-neutral-300">{n}</span>
              <span className="text-neutral-200">{t}</span>
            </div>
          ))}
        </div>
        <div className="space-y-1.5 border-t border-white/[0.06] pt-3 text-[10px]">
          <div className="flex justify-between text-neutral-500"><span>Subtotal</span><span>Rp 177.000</span></div>
          <div className="flex justify-between text-neutral-500"><span>Member discount 10%</span><span>− Rp 17.700</span></div>
          <div className="flex justify-between text-neutral-500"><span>PB1 10%</span><span>Rp 15.930</span></div>
          <div className="flex justify-between pt-1 text-[13px] font-semibold text-neutral-100"><span>Total</span><span>Rp 175.230</span></div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5 text-[10px]">
          {["Cash", "QRIS", "Card"].map((m, i) => (
            <span key={m} className={`rounded-md py-1.5 text-center ${i === 1 ? "bg-white/[0.12] text-neutral-100" : "bg-white/[0.04] text-neutral-500"}`}>{m}</span>
          ))}
        </div>
        <div className="mt-3 rounded-lg bg-orange-300 py-2.5 text-center text-[12px] font-semibold text-black">Charge Rp 175.230</div>
      </aside>
    </div>
  );
}

export const mockups: Record<string, () => React.ReactElement> = {
  "manufacturing-erp": ErpMock,
  "hris-payroll": HrisMock,
  "solana-program": SolanaMock,
  "rust-indexer": IndexerMock,
  "pos-inventory": PosMock,
};

export const mockHost: Record<string, string> = {
  "manufacturing-erp": "erp.internal",
  "hris-payroll": "hris.internal",
  "solana-program": "app.vaultr.xyz",
  "rust-indexer": "indexer.internal",
  "pos-inventory": "pos.internal",
};
