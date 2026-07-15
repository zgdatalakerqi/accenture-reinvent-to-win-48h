"use client";

import { useMemo, useRef, useState } from "react";

type ScenarioKey = "retail" | "manufacturing" | "financial";

type Scenario = {
  label: string;
  eyebrow: string;
  prompt: string;
  signals: { title: string; detail: string; source: string }[];
  opportunities: { title: string; value: string; detail: string; confidence: string }[];
  roadmap: { phase: string; title: string; detail: string }[];
};

const scenarios: Record<ScenarioKey, Scenario> = {
  retail: {
    label: "Global retail",
    eyebrow: "Margin recovery",
    prompt:
      "A global retailer is facing margin pressure, excess inventory, localized stock-outs and inconsistent promotion performance. Build an agentic AI proof of value that can improve profitability without using client-confidential data.",
    signals: [
      {
        title: "Margin pressure is measurable",
        detail: "Promotion leakage and markdown exposure are the fastest testable value pools.",
        source: "Public financial disclosures + synthetic P&L",
      },
      {
        title: "Inventory decisions are fragmented",
        detail: "Demand, stock and promotion decisions operate at different cadences and grains.",
        source: "Synthetic operating model benchmark",
      },
      {
        title: "Agent-ready product data is emerging",
        detail: "Machine-readable product, price and availability signals are becoming a growth capability.",
        source: "Public industry research",
      },
    ],
    opportunities: [
      {
        title: "Margin Recovery Agent",
        value: "$3.5M–$6.2M",
        detail: "Detect promotion leakage, stock imbalance and recovery actions by category and market.",
        confidence: "High",
      },
      {
        title: "Agent-ready Data Foundation",
        value: "30–45% faster",
        detail: "Create trusted product, inventory and offer data products with evidence-level traceability.",
        confidence: "Medium-high",
      },
      {
        title: "Category Co-intelligence",
        value: "8–12 hrs/week",
        detail: "Give category teams a decision copilot with human approval at every commercial action.",
        confidence: "Medium",
      },
    ],
    roadmap: [
      { phase: "0–30 days", title: "Prove", detail: "One category, two markets, synthetic data and agreed value baseline." },
      { phase: "31–60 days", title: "Connect", detail: "Add governed data products, approval gates and value telemetry." },
      { phase: "61–90 days", title: "Scale", detail: "Expand categories, operationalize controls and package the reusable offering." },
    ],
  },
  manufacturing: {
    label: "Manufacturing",
    eyebrow: "Plant performance",
    prompt:
      "A multi-site manufacturer wants to reduce unplanned downtime and quality losses, but operational data is fragmented across plants. Build an agentic AI proof of value with a scalable human-led operating model.",
    signals: [
      {
        title: "Downtime hides across systems",
        detail: "Maintenance logs, sensor events and work orders lack a shared operational context.",
        source: "Synthetic asset and work-order data",
      },
      {
        title: "Expert knowledge is hard to scale",
        detail: "Root-cause decisions depend on a small number of experienced engineers.",
        source: "Public operating model benchmark",
      },
      {
        title: "Human approval remains essential",
        detail: "AI can recommend actions, while safety-critical decisions stay with plant teams.",
        source: "Responsible AI control pattern",
      },
    ],
    opportunities: [
      {
        title: "Reliability Orchestrator",
        value: "8–15% less downtime",
        detail: "Coordinate diagnostic agents across maintenance, quality and production signals.",
        confidence: "High",
      },
      {
        title: "Operational Knowledge Graph",
        value: "25–40% faster",
        detail: "Connect assets, failures, work orders and expert decisions with provenance.",
        confidence: "Medium-high",
      },
      {
        title: "Shift Co-intelligence",
        value: "5–8 hrs/week",
        detail: "Generate evidence-backed handovers and recommended actions for supervisors.",
        confidence: "Medium",
      },
    ],
    roadmap: [
      { phase: "0–30 days", title: "Prove", detail: "Select one asset family and establish downtime and quality baselines." },
      { phase: "31–60 days", title: "Connect", detail: "Integrate governed event streams, maintenance context and human gates." },
      { phase: "61–90 days", title: "Scale", detail: "Replicate the agent pattern across lines and sites with common controls." },
    ],
  },
  financial: {
    label: "Financial services",
    eyebrow: "Service productivity",
    prompt:
      "A financial institution needs to improve customer-service productivity while maintaining regulatory, privacy and conduct controls. Build a responsible agentic AI proof of value using public and synthetic data.",
    signals: [
      {
        title: "Service work is context-heavy",
        detail: "Agents spend time finding policy, product and interaction context before acting.",
        source: "Synthetic service journey data",
      },
      {
        title: "Control evidence is fragmented",
        detail: "Policy checks and decision rationales are not consistently captured at the point of work.",
        source: "Public regulatory patterns",
      },
      {
        title: "Human accountability is non-negotiable",
        detail: "AI should prepare and recommend; authorized employees approve material actions.",
        source: "Responsible AI control pattern",
      },
    ],
    opportunities: [
      {
        title: "Service Resolution Agent",
        value: "20–30% faster",
        detail: "Assemble customer context, policy evidence and next-best actions for review.",
        confidence: "High",
      },
      {
        title: "Control Evidence Ledger",
        value: "100% traceable",
        detail: "Record sources, model actions, approvals and exceptions for every recommendation.",
        confidence: "Medium-high",
      },
      {
        title: "Knowledge Product Layer",
        value: "15–25% reuse",
        detail: "Turn approved policy and product content into governed, reusable AI context.",
        confidence: "Medium",
      },
    ],
    roadmap: [
      { phase: "0–30 days", title: "Prove", detail: "One service journey, synthetic records and pre-agreed control boundaries." },
      { phase: "31–60 days", title: "Connect", detail: "Add governed knowledge products, evidence capture and reviewer workflow." },
      { phase: "61–90 days", title: "Scale", detail: "Extend journeys, measure outcomes and operationalize model monitoring." },
    ],
  },
};

const agents = [
  { name: "Signal Agent", code: "01", output: "Evidence-backed client signals" },
  { name: "Value Agent", code: "02", output: "Prioritized value pools & KPIs" },
  { name: "Architecture Agent", code: "03", output: "Data, AI & control blueprint" },
  { name: "Prototype Agent", code: "04", output: "Demo-ready workflow" },
  { name: "Risk Agent", code: "05", output: "Traceability & safety checks" },
];

export default function Home() {
  const [scenarioKey, setScenarioKey] = useState<ScenarioKey>("retail");
  const [prompt, setPrompt] = useState(scenarios.retail.prompt);
  const [activeAgent, setActiveAgent] = useState(-1);
  const [runState, setRunState] = useState<"idle" | "running" | "done">("idle");
  const [showResults, setShowResults] = useState(false);
  const [revenue, setRevenue] = useState(2400);
  const [leakage, setLeakage] = useState(1.2);
  const [capture, setCapture] = useState(12);
  const [cost, setCost] = useState(0.9);
  const resultsRef = useRef<HTMLDivElement>(null);

  const scenario = scenarios[scenarioKey];
  const annualValue = useMemo(
    () => (revenue * (leakage / 100) * (capture / 100)),
    [revenue, leakage, capture],
  );
  const roi = useMemo(
    () => (cost > 0 ? Math.round(((annualValue - cost) / cost) * 100) : 0),
    [annualValue, cost],
  );

  const progress = runState === "done" ? 100 : activeAgent < 0 ? 6 : Math.min(94, (activeAgent + 1) * 19);

  function chooseScenario(key: ScenarioKey) {
    setScenarioKey(key);
    setPrompt(scenarios[key].prompt);
    setRunState("idle");
    setActiveAgent(-1);
    setShowResults(false);
  }

  function runFactory() {
    if (!prompt.trim() || runState === "running") return;
    setRunState("running");
    setActiveAgent(0);
    setShowResults(false);

    agents.forEach((_, index) => {
      window.setTimeout(() => setActiveAgent(index), index * 650);
    });

    window.setTimeout(() => {
      setRunState("done");
      setActiveAgent(agents.length);
      setShowResults(true);
      window.setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 160);
    }, agents.length * 650 + 250);
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Reinvent-to-Win home">
          <span className="brand-mark" aria-hidden="true">R</span>
          <span>
            <strong>Reinvent-to-Win</strong>
            <small>Agentic AI Client Value Factory</small>
          </span>
        </a>
        <div className="header-meta">
          <span className="status-dot"><i /> Private prototype</span>
          <a href="#architecture">How it works</a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span>48H</span> FROM CLIENT SIGNAL TO PROOF OF VALUE</div>
          <h1>Turn a client challenge into a <em>demo-ready AI solution.</em></h1>
          <p>
            Five specialized agents transform public evidence and a business problem into a value case,
            working prototype, architecture and 90-day action plan—while people stay in the lead.
          </p>
          <div className="trust-row" aria-label="Prototype principles">
            <span>Public + synthetic data</span>
            <span>Human approval gates</span>
            <span>Evidence-level traceability</span>
          </div>
        </div>
        <div className="impact-card">
          <span className="impact-label">North Star</span>
          <strong>Client-validated AI value proofs</strong>
          <p>Created per month, not prompts generated.</p>
          <div className="impact-grid">
            <div><b>48h</b><small>target cycle</small></div>
            <div><b>5</b><small>specialist agents</small></div>
            <div><b>3</b><small>human gates</small></div>
          </div>
        </div>
      </section>

      <section className="factory-shell" aria-labelledby="factory-title">
        <div className="factory-head">
          <div>
            <span className="section-kicker">LIVE WORKFLOW</span>
            <h2 id="factory-title">Launch the value factory</h2>
          </div>
          <div className="scenario-tabs" role="group" aria-label="Select demo scenario">
            {(Object.keys(scenarios) as ScenarioKey[]).map((key) => (
              <button
                key={key}
                className={scenarioKey === key ? "active" : ""}
                onClick={() => chooseScenario(key)}
              >
                {scenarios[key].label}
              </button>
            ))}
          </div>
        </div>

        <div className="factory-grid">
          <div className="challenge-panel">
            <div className="panel-label">
              <span>CLIENT CHALLENGE</span>
              <b>{scenario.eyebrow}</b>
            </div>
            <label htmlFor="challenge">What outcome does the client need?</label>
            <textarea
              id="challenge"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              rows={8}
            />
            <div className="input-meta">
              <span>No confidential or personal data</span>
              <span>{prompt.length} characters</span>
            </div>
            <button className="run-button" onClick={runFactory} disabled={runState === "running" || !prompt.trim()}>
              <span>{runState === "running" ? "Orchestrating agents" : runState === "done" ? "Run again" : "Generate proof of value"}</span>
              <b aria-hidden="true">{runState === "running" ? `${progress}%` : "→"}</b>
            </button>
          </div>

          <div className="orchestration-panel">
            <div className="orchestration-head">
              <span>AGENT ORCHESTRATION</span>
              <small>{runState === "idle" ? "Ready" : runState === "running" ? "In progress" : "Complete"}</small>
            </div>
            <div className="progress-track" aria-label={`Workflow progress ${progress}%`}>
              <span style={{ width: `${progress}%` }} />
            </div>
            <div className="agent-list">
              {agents.map((agent, index) => {
                const isDone = runState === "done" || index < activeAgent;
                const isActive = runState === "running" && index === activeAgent;
                return (
                  <div className={`agent-row ${isDone ? "done" : ""} ${isActive ? "active" : ""}`} key={agent.name}>
                    <span className="agent-code">{isDone ? "✓" : agent.code}</span>
                    <span><strong>{agent.name}</strong><small>{agent.output}</small></span>
                    <i>{isActive ? "Working" : isDone ? "Verified" : "Queued"}</i>
                  </div>
                );
              })}
            </div>
            <div className="approval-gates">
              <span>Human gate 1 <b>Problem</b></span>
              <span>Human gate 2 <b>Value</b></span>
              <span>Human gate 3 <b>Release</b></span>
            </div>
          </div>
        </div>
      </section>

      <div ref={resultsRef} className={`results ${showResults ? "visible" : ""}`} aria-live="polite">
        {showResults && (
          <>
            <section className="results-hero">
              <div>
                <span className="section-kicker">VALUE PROOF GENERATED</span>
                <h2>{scenario.label}: {scenario.eyebrow}</h2>
                <p>A decision-ready opportunity pack built from governed evidence and explicit assumptions.</p>
              </div>
              <div className="result-stamp"><span>5/5</span> control checks passed</div>
            </section>

            <section className="content-section">
              <div className="section-title">
                <div><span>01</span><h3>Client signal brief</h3></div>
                <p>Facts, judgments and assumptions remain visibly separated.</p>
              </div>
              <div className="signal-grid">
                {scenario.signals.map((signal, index) => (
                  <article className="signal-card" key={signal.title}>
                    <span className="signal-index">0{index + 1}</span>
                    <h4>{signal.title}</h4>
                    <p>{signal.detail}</p>
                    <small><b>Evidence</b>{signal.source}</small>
                  </article>
                ))}
              </div>
            </section>

            <section className="content-section dark-section">
              <div className="section-title light">
                <div><span>02</span><h3>Prioritized value pools</h3></div>
                <p>Value ranges are hypotheses to validate, not guaranteed outcomes.</p>
              </div>
              <div className="opportunity-list">
                {scenario.opportunities.map((item, index) => (
                  <article key={item.title}>
                    <span className="rank">{index + 1}</span>
                    <div><h4>{item.title}</h4><p>{item.detail}</p></div>
                    <strong>{item.value}</strong>
                    <small>{item.confidence} confidence</small>
                  </article>
                ))}
              </div>
            </section>

            <section className="content-section roi-section">
              <div className="section-title">
                <div><span>03</span><h3>Transparent value case</h3></div>
                <p>Every number is editable and tied to a visible assumption.</p>
              </div>
              <div className="roi-grid">
                <div className="assumption-form">
                  <label>Annual revenue base <span>USD millions</span><input type="number" value={revenue} min="1" onChange={(e) => setRevenue(Number(e.target.value))} /></label>
                  <label>Addressable leakage <span>% of revenue</span><input type="number" value={leakage} min="0" step="0.1" onChange={(e) => setLeakage(Number(e.target.value))} /></label>
                  <label>Year-one capture <span>% of leakage</span><input type="number" value={capture} min="0" max="100" onChange={(e) => setCapture(Number(e.target.value))} /></label>
                  <label>Program cost <span>USD millions</span><input type="number" value={cost} min="0.1" step="0.1" onChange={(e) => setCost(Number(e.target.value))} /></label>
                </div>
                <div className="roi-output">
                  <span>Illustrative annual value</span>
                  <strong>${annualValue.toFixed(1)}M</strong>
                  <div><b>{roi}%</b><small>illustrative year-one ROI</small></div>
                  <p>Formula: revenue × addressable leakage × capture rate. Excludes benefits not yet evidenced.</p>
                </div>
              </div>
            </section>

            <section className="content-section" id="architecture">
              <div className="section-title">
                <div><span>04</span><h3>From signal to governed action</h3></div>
                <p>The data architecture is the trust layer—not the headline.</p>
              </div>
              <div className="architecture-flow" aria-label="Solution architecture flow">
                <div><span>INPUT</span><b>Public evidence</b><small>Synthetic operating data</small></div>
                <i>→</i>
                <div className="accent-box"><span>TRUST</span><b>Value Evidence Graph</b><small>Sources · KPIs · assumptions · lineage</small></div>
                <i>→</i>
                <div><span>INTELLIGENCE</span><b>Agent orchestrator</b><small>Signal · value · architecture · prototype · risk</small></div>
                <i>→</i>
                <div><span>OUTCOME</span><b>Value proof pack</b><small>Demo · ROI · blueprint · roadmap</small></div>
              </div>
              <div className="control-strip">
                <span><b>01</b> Source provenance</span>
                <span><b>02</b> Metric contracts</span>
                <span><b>03</b> Human approvals</span>
                <span><b>04</b> Agent audit log</span>
                <span><b>05</b> Responsible AI</span>
              </div>
            </section>

            <section className="content-section roadmap-section">
              <div className="section-title">
                <div><span>05</span><h3>90-day path to measurable value</h3></div>
                <p>Start narrow, prove value, then reuse the platform pattern.</p>
              </div>
              <div className="roadmap-grid">
                {scenario.roadmap.map((item) => (
                  <article key={item.phase}>
                    <span>{item.phase}</span>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="closing-banner">
              <div><span>REINVENT FOR POSSIBLE</span><h2>Move from AI ideas to client outcomes—at speed.</h2></div>
              <button onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); }}>Build another value proof ↑</button>
            </section>
          </>
        )}
      </div>

      <footer>
        <div><strong>Reinvent-to-Win 48H</strong><span>Competition prototype · Built with GitHub Copilot</span></div>
        <p>Demonstration only. All figures are illustrative and use public or synthetic information.</p>
      </footer>
    </main>
  );
}
