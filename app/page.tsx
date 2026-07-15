"use client";

import { useMemo, useRef, useState } from "react";

type Lang = "en" | "zh";
type ScenarioKey = "retail" | "manufacturing" | "financial";
type InputMode = "challenge" | "media";
type Localized = { en: string; zh: string };
type Scenario = {
  label: Localized;
  eyebrow: Localized;
  prompt: Localized;
  signals: { title: Localized; detail: Localized; source: Localized }[];
  opportunities: { title: Localized; value: string; detail: Localized; confidence: Localized }[];
  roadmap: { phase: Localized; title: Localized; detail: Localized }[];
};

const l = (en: string, zh: string): Localized => ({ en, zh });
const tx = (value: Localized, lang: Lang) => value[lang];

const scenarios: Record<ScenarioKey, Scenario> = {
  retail: {
    label: l("Global retail", "全球零售"),
    eyebrow: l("Margin recovery", "利润恢复"),
    prompt: l(
      "A global retailer is facing margin pressure, excess inventory, localized stock-outs and inconsistent promotion performance. Build an agentic AI proof of value that can improve profitability without using client-confidential data.",
      "一家全球零售企业面临利润率压力、库存积压、局部缺货和促销表现不一致等问题。请在不使用客户机密数据的前提下，设计一个能够改善盈利能力的智能体AI价值验证方案。",
    ),
    signals: [
      { title: l("Margin pressure is measurable", "利润压力可以量化"), detail: l("Promotion leakage and markdown exposure are the fastest testable value pools.", "促销泄漏和降价损失是最适合快速验证的价值池。"), source: l("Public disclosures + synthetic P&L", "公开披露信息＋合成损益数据") },
      { title: l("Inventory decisions are fragmented", "库存决策相互割裂"), detail: l("Demand, stock and promotion decisions run at different cadences and grains.", "需求、库存和促销决策采用不同的周期和数据粒度。"), source: l("Synthetic operating model benchmark", "合成运营模型基准") },
      { title: l("Agent-ready product data is emerging", "面向智能体的产品数据正在形成"), detail: l("Machine-readable product, price and availability signals are becoming a growth capability.", "机器可读的产品、价格和可售性信息正在成为新的增长能力。"), source: l("Public industry research", "公开行业研究") },
    ],
    opportunities: [
      { title: l("Margin Recovery Agent", "利润恢复智能体"), value: "$3.5M–$6.2M", detail: l("Detect promotion leakage, stock imbalance and recovery actions by category and market.", "按品类和市场识别促销泄漏、库存失衡及恢复措施。"), confidence: l("High", "高") },
      { title: l("Agent-ready Data Foundation", "智能体就绪数据基础"), value: "30–45%", detail: l("Create trusted product, inventory and offer data products with traceability.", "建立可追溯的可信产品、库存与促销数据产品。"), confidence: l("Medium-high", "中高") },
      { title: l("Category Co-intelligence", "品类协同智能"), value: "8–12h/wk", detail: l("Give category teams a decision copilot with human approval at commercial actions.", "为品类团队提供在商业操作前由人工审批的决策助手。"), confidence: l("Medium", "中") },
    ],
    roadmap: [
      { phase: l("0–30 days", "0–30天"), title: l("Prove", "验证"), detail: l("One category, two markets, synthetic data and an agreed value baseline.", "选择一个品类、两个市场，使用合成数据并确认价值基线。") },
      { phase: l("31–60 days", "31–60天"), title: l("Connect", "连接"), detail: l("Add governed data products, approval gates and value telemetry.", "接入治理后的数据产品、审批控制和价值监测。") },
      { phase: l("61–90 days", "61–90天"), title: l("Scale", "扩展"), detail: l("Expand categories and package the reusable offering.", "扩展更多品类，并将能力包装为可复用解决方案。") },
    ],
  },
  manufacturing: {
    label: l("Manufacturing", "制造业"),
    eyebrow: l("Plant performance", "工厂绩效"),
    prompt: l(
      "A multi-site manufacturer wants to reduce unplanned downtime and quality losses, but operational data is fragmented across plants. Build an agentic AI proof of value with a scalable human-led operating model.",
      "一家多工厂制造企业希望降低非计划停机和质量损失，但运营数据分散在不同工厂。请设计一个可扩展、由人主导的智能体AI价值验证方案。",
    ),
    signals: [
      { title: l("Downtime hides across systems", "停机原因分散在多个系统"), detail: l("Maintenance logs, sensor events and work orders lack shared context.", "维修日志、传感器事件和工单缺少统一业务上下文。"), source: l("Synthetic asset and work-order data", "合成设备与工单数据") },
      { title: l("Expert knowledge is hard to scale", "专家知识难以规模化"), detail: l("Root-cause decisions depend on a small number of experienced engineers.", "根因分析依赖少数经验丰富的工程师。"), source: l("Public operating model benchmark", "公开运营模型基准") },
      { title: l("Human approval remains essential", "人工审批仍不可或缺"), detail: l("AI recommends actions while plant teams own safety-critical decisions.", "AI提供建议，工厂团队负责安全关键决策。"), source: l("Responsible AI control pattern", "负责任AI控制模式") },
    ],
    opportunities: [
      { title: l("Reliability Orchestrator", "可靠性编排智能体"), value: "8–15%", detail: l("Coordinate diagnostic agents across maintenance, quality and production.", "跨维修、质量和生产环节编排诊断智能体。"), confidence: l("High", "高") },
      { title: l("Operational Knowledge Graph", "运营知识图谱"), value: "25–40%", detail: l("Connect assets, failures, work orders and expert decisions with provenance.", "连接设备、故障、工单和专家决策并保留来源。"), confidence: l("Medium-high", "中高") },
      { title: l("Shift Co-intelligence", "班次协同智能"), value: "5–8h/wk", detail: l("Generate evidence-backed handovers and actions for supervisors.", "为主管生成有证据支持的交接信息和行动建议。"), confidence: l("Medium", "中") },
    ],
    roadmap: [
      { phase: l("0–30 days", "0–30天"), title: l("Prove", "验证"), detail: l("Select one asset family and establish downtime and quality baselines.", "选择一类设备并建立停机和质量基线。") },
      { phase: l("31–60 days", "31–60天"), title: l("Connect", "连接"), detail: l("Integrate governed event streams, maintenance context and human gates.", "整合治理后的事件流、维修上下文和人工审批。") },
      { phase: l("61–90 days", "61–90天"), title: l("Scale", "扩展"), detail: l("Replicate the agent pattern across lines and sites.", "将智能体模式复制到更多产线和工厂。") },
    ],
  },
  financial: {
    label: l("Financial services", "金融服务"),
    eyebrow: l("Service productivity", "服务生产力"),
    prompt: l(
      "A financial institution needs to improve customer-service productivity while maintaining regulatory, privacy and conduct controls. Build a responsible agentic AI proof of value using public and synthetic data.",
      "一家金融机构需要在满足监管、隐私和行为控制要求的同时提升客户服务生产力。请使用公开与合成数据设计负责任的智能体AI价值验证方案。",
    ),
    signals: [
      { title: l("Service work is context-heavy", "服务工作高度依赖上下文"), detail: l("Employees spend time finding policy, product and interaction context.", "员工需要花费大量时间寻找政策、产品和交互信息。"), source: l("Synthetic service journey data", "合成服务旅程数据") },
      { title: l("Control evidence is fragmented", "控制证据相互割裂"), detail: l("Policy checks and decision rationales are not captured consistently.", "政策检查和决策理由没有得到一致记录。"), source: l("Public regulatory patterns", "公开监管模式") },
      { title: l("Human accountability is essential", "人工问责不可替代"), detail: l("AI prepares recommendations; authorized employees approve material actions.", "AI准备建议，获授权员工审批重要操作。"), source: l("Responsible AI control pattern", "负责任AI控制模式") },
    ],
    opportunities: [
      { title: l("Service Resolution Agent", "服务解决智能体"), value: "20–30%", detail: l("Assemble context, policy evidence and next-best actions for review.", "汇集客户上下文、政策证据和下一最佳行动供人工审阅。"), confidence: l("High", "高") },
      { title: l("Control Evidence Ledger", "控制证据账本"), value: "100%", detail: l("Record sources, model actions, approvals and exceptions.", "记录信息来源、模型操作、审批和例外。"), confidence: l("Medium-high", "中高") },
      { title: l("Knowledge Product Layer", "知识产品层"), value: "15–25%", detail: l("Turn approved policy and product content into governed AI context.", "将已批准的政策和产品内容转化为受治理的AI上下文。"), confidence: l("Medium", "中") },
    ],
    roadmap: [
      { phase: l("0–30 days", "0–30天"), title: l("Prove", "验证"), detail: l("One service journey, synthetic records and agreed control boundaries.", "选择一个服务旅程，使用合成记录并确认控制边界。") },
      { phase: l("31–60 days", "31–60天"), title: l("Connect", "连接"), detail: l("Add governed knowledge products, evidence capture and reviewer workflow.", "接入治理后的知识产品、证据记录和审阅流程。") },
      { phase: l("61–90 days", "61–90天"), title: l("Scale", "扩展"), detail: l("Extend journeys and operationalize model monitoring.", "扩展更多服务旅程并实现模型监控运营化。") },
    ],
  },
};

const copy = {
  subtitle: l("Agentic AI Client Value Factory", "智能体AI客户价值工厂"),
  prototype: l("GitHub-ready prototype", "GitHub就绪原型"),
  how: l("How it works", "工作原理"),
  heroTag: l("FROM CLIENT SIGNAL TO PROOF OF VALUE", "从客户信号到价值验证"),
  heroA: l("Turn a client challenge into a", "将客户挑战转化为"),
  heroB: l("demo-ready AI solution.", "可演示的AI解决方案。"),
  heroText: l("Five specialized agents transform public evidence, business questions and meeting recordings into a value case, prototype, architecture and 90-day plan—while people stay in the lead.", "五个专业智能体将公开证据、业务问题及会议录音转化为价值案例、原型、架构和90天计划，同时确保人始终掌握最终决策权。"),
  trust1: l("Public + synthetic data", "公开＋合成数据"), trust2: l("Human approval gates", "人工审批控制"), trust3: l("Evidence-level traceability", "证据级可追溯性"),
  north: l("North Star", "北极星指标"), northValue: l("Client-validated AI value proofs", "客户认可的AI价值验证"), northText: l("Created per month, not prompts generated.", "衡量每月形成的价值验证，而不是生成的提示词数量。"),
  cycle: l("target cycle", "目标周期"), specialist: l("specialist agents", "专业智能体"), gates: l("human gates", "人工审批点"),
  live: l("LIVE WORKFLOW", "实时工作流"), launch: l("Launch the value factory", "启动客户价值工厂"),
  businessInput: l("Business challenge", "业务问题"), mediaInput: l("Audio / screen recording", "音频／录屏"),
  clientChallenge: l("CLIENT CHALLENGE", "客户挑战"), question: l("What outcome does the client need?", "客户需要实现什么业务成果？"),
  noData: l("No confidential or personal data", "不得包含机密或个人数据"), characters: l("characters", "字符"),
  uploadTitle: l("Drop or choose an audio / video file", "拖入或选择音频／视频文件"), uploadTypes: l("MP3, WAV, M4A, MP4, MOV or WEBM · processed locally in this prototype", "支持MP3、WAV、M4A、MP4、MOV或WEBM · 本原型仅在本地处理"),
  chooseFile: l("Choose file", "选择文件"), sample: l("Use synthetic sample recording", "使用合成示例录音"), sampleName: l("Retail_margin_workshop_sample.mp4", "零售利润工作坊_示例录屏.mp4"),
  mediaNotice: l("Demo mode: file metadata stays in your browser. Production transcription requires an approved speech service; GitHub Copilot analyzes the resulting transcript.", "演示模式：文件元数据仅保留在浏览器中。生产环境转写需接入公司批准的语音服务，再由GitHub Copilot分析转写文本。"),
  generate: l("Generate proof of value", "生成价值验证"), analyze: l("Analyze recording", "分析录音／录屏"), orchestrating: l("Orchestrating agents", "正在编排智能体"), runAgain: l("Run again", "重新运行"),
  orchestration: l("AGENT ORCHESTRATION", "智能体编排"), ready: l("Ready", "就绪"), progress: l("In progress", "处理中"), complete: l("Complete", "完成"),
  queued: l("Queued", "等待中"), working: l("Working", "处理中"), verified: l("Verified", "已验证"),
  problemGate: l("Problem", "问题"), valueGate: l("Value", "价值"), releaseGate: l("Release", "发布"), humanGate: l("Human gate", "人工审批"),
  generated: l("VALUE PROOF GENERATED", "价值验证已生成"), generatedMedia: l("RECORDING ANALYSIS + VALUE PROOF GENERATED", "录音分析及价值验证已生成"),
  decisionReady: l("A decision-ready opportunity pack built from governed evidence and explicit assumptions.", "基于受治理证据和明确假设生成的决策级机会方案包。"), checks: l("control checks passed", "项控制检查通过"),
  recordingInsights: l("Recording intelligence", "录音／录屏智能分析"), recordingSub: l("Convert conversations into decisions, actions, risks and evidence.", "将对话转化为决策、行动、风险和证据。"),
  summary: l("Executive summary", "管理层摘要"), summaryText: l("The client needs a fast, evidence-backed path from margin pressure to a measurable AI proof of value.", "客户需要一条从利润压力快速走向可衡量AI价值验证的证据化路径。"),
  decisions: l("Decisions captured", "已识别决策"), decisionsText: l("Prioritize one category and two markets; use synthetic data for the first demonstration.", "优先选择一个品类和两个市场，首次演示使用合成数据。"),
  actions: l("Actions identified", "已识别行动"), actionsText: l("Confirm KPI baseline, nominate business owner and prepare the 30-day proof sprint.", "确认KPI基线、指定业务负责人并准备30天验证冲刺。"),
  risks: l("Risks flagged", "已识别风险"), risksText: l("No client data in the contest demo; validate value assumptions before external use.", "比赛Demo不得使用客户数据；对外使用前必须验证价值假设。"),
  connectorPending: l("Prototype interpretation layer · approved transcription connector pending", "原型分析层 · 待接入公司批准的转写服务"),
  signalBrief: l("Client signal brief", "客户信号摘要"), signalSub: l("Facts, judgments and assumptions remain visibly separated.", "明确区分事实、初步判断和待验证假设。"), evidence: l("Evidence", "证据"),
  valuePools: l("Prioritized value pools", "优先价值池"), valueSub: l("Value ranges are hypotheses to validate, not guaranteed outcomes.", "价值区间是需要验证的假设，并非承诺结果。"), confidence: l("confidence", "置信度"),
  valueCase: l("Transparent value case", "透明的价值测算"), valueCaseSub: l("Every number is editable and tied to a visible assumption.", "每个数字均可调整，并对应明确假设。"),
  revenue: l("Annual revenue base", "年度收入基数"), leakage: l("Addressable leakage", "可改善损失"), capture: l("Year-one capture", "首年价值捕获"), programCost: l("Program cost", "项目成本"),
  annualValue: l("Illustrative annual value", "示例年度价值"), illustrativeRoi: l("illustrative year-one ROI", "示例首年ROI"), formula: l("Formula: revenue × addressable leakage × capture rate. Excludes benefits not yet evidenced.", "公式：收入×可改善损失×价值捕获率。未计入尚无证据支持的收益。"),
  governedAction: l("From signal to governed action", "从信号到受治理行动"), architectureSub: l("The data architecture is the trust layer—not the headline.", "数据架构是信任基础，而不是方案标题。"),
  input: l("INPUT", "输入"), publicEvidence: l("Public evidence", "公开证据"), syntheticData: l("Synthetic operating data", "合成运营数据"), trust: l("TRUST", "信任"), evidenceGraph: l("Value Evidence Graph", "价值证据图谱"), evidenceGraphSub: l("Sources · KPIs · assumptions · lineage", "来源 · KPI · 假设 · 血缘"), intelligence: l("INTELLIGENCE", "智能"), agentOrchestrator: l("Agent orchestrator", "智能体编排器"), orchestratorSub: l("Signal · value · architecture · prototype · risk", "信号 · 价值 · 架构 · 原型 · 风险"), outcome: l("OUTCOME", "输出"), pack: l("Value proof pack", "价值验证包"), packSub: l("Demo · ROI · blueprint · roadmap", "演示 · ROI · 蓝图 · 路线图"),
  controls: [l("Source provenance", "来源追溯"), l("Metric contracts", "指标契约"), l("Human approvals", "人工审批"), l("Agent audit log", "智能体审计日志"), l("Responsible AI", "负责任AI")],
  path90: l("90-day path to measurable value", "90天可衡量价值路径"), pathSub: l("Start narrow, prove value, then reuse the platform pattern.", "小范围启动、验证价值，再复用平台模式。"),
  theme: l("REINVENT FOR POSSIBLE", "重塑非凡"), closing: l("Move from AI ideas to client outcomes—at speed.", "让AI创意快速转化为客户成果。"), another: l("Build another value proof ↑", "创建另一个价值验证 ↑"),
  footer: l("Competition prototype · Built with GitHub Copilot", "比赛原型 · 使用GitHub Copilot构建"), disclaimer: l("Demonstration only. All figures are illustrative and use public or synthetic information.", "仅用于演示。所有数字均为示例，并仅使用公开或合成信息。"),
};

const agents = [
  { code: "01", name: l("Signal Agent", "信号智能体"), output: l("Evidence-backed client signals", "提取有证据支持的客户信号") },
  { code: "02", name: l("Value Agent", "价值智能体"), output: l("Prioritized value pools & KPIs", "识别价值池并定义KPI") },
  { code: "03", name: l("Architecture Agent", "架构智能体"), output: l("Data, AI & control blueprint", "生成数据、AI及控制蓝图") },
  { code: "04", name: l("Prototype Agent", "原型智能体"), output: l("Demo-ready workflow", "构建可演示工作流") },
  { code: "05", name: l("Risk Agent", "风险智能体"), output: l("Traceability & safety checks", "执行可追溯与安全检查") },
];

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [scenarioKey, setScenarioKey] = useState<ScenarioKey>("retail");
  const [inputMode, setInputMode] = useState<InputMode>("challenge");
  const [prompt, setPrompt] = useState(tx(scenarios.retail.prompt, "en"));
  const [file, setFile] = useState<{ name: string; size: number; type: string } | null>(null);
  const [sampleRecording, setSampleRecording] = useState(false);
  const [activeAgent, setActiveAgent] = useState(-1);
  const [runState, setRunState] = useState<"idle" | "running" | "done">("idle");
  const [showResults, setShowResults] = useState(false);
  const [revenue, setRevenue] = useState(2400);
  const [leakage, setLeakage] = useState(1.2);
  const [capture, setCapture] = useState(12);
  const [cost, setCost] = useState(0.9);
  const resultsRef = useRef<HTMLDivElement>(null);
  const scenario = scenarios[scenarioKey];

  const annualValue = useMemo(() => revenue * (leakage / 100) * (capture / 100), [revenue, leakage, capture]);
  const roi = useMemo(() => (cost > 0 ? Math.round(((annualValue - cost) / cost) * 100) : 0), [annualValue, cost]);
  const progress = runState === "done" ? 100 : activeAgent < 0 ? 6 : Math.min(94, (activeAgent + 1) * 19);
  const canRun = inputMode === "challenge" ? Boolean(prompt.trim()) : Boolean(file || sampleRecording);

  function changeLanguage(next: Lang) {
    if (prompt === tx(scenario.prompt, lang)) setPrompt(tx(scenario.prompt, next));
    setLang(next);
    document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
  }

  function chooseScenario(key: ScenarioKey) {
    setScenarioKey(key);
    setPrompt(tx(scenarios[key].prompt, lang));
    resetRun();
  }

  function resetRun() {
    setRunState("idle");
    setActiveAgent(-1);
    setShowResults(false);
  }

  function switchInput(mode: InputMode) {
    setInputMode(mode);
    resetRun();
  }

  function handleFile(selected: File | undefined) {
    if (!selected) return;
    setFile({ name: selected.name, size: selected.size, type: selected.type || "media" });
    setSampleRecording(false);
    resetRun();
  }

  function runFactory() {
    if (!canRun || runState === "running") return;
    setRunState("running");
    setActiveAgent(0);
    setShowResults(false);
    agents.forEach((_, index) => window.setTimeout(() => setActiveAgent(index), index * 650));
    window.setTimeout(() => {
      setRunState("done");
      setActiveAgent(agents.length);
      setShowResults(true);
      window.setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 160);
    }, agents.length * 650 + 250);
  }

  const runLabel = runState === "running" ? tx(copy.orchestrating, lang) : runState === "done" ? tx(copy.runAgain, lang) : inputMode === "media" ? tx(copy.analyze, lang) : tx(copy.generate, lang);
  const mediaName = file?.name || tx(copy.sampleName, lang);

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Reinvent-to-Win home"><span className="brand-mark">R</span><span><strong>Reinvent-to-Win</strong><small>{tx(copy.subtitle, lang)}</small></span></a>
        <div className="header-meta">
          <span className="status-dot"><i /> {tx(copy.prototype, lang)}</span>
          <a href="#architecture">{tx(copy.how, lang)}</a>
          <div className="language-toggle" role="group" aria-label="Language"><button className={lang === "en" ? "active" : ""} onClick={() => changeLanguage("en")}>EN</button><button className={lang === "zh" ? "active" : ""} onClick={() => changeLanguage("zh")}>中文</button></div>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy"><div className="eyebrow"><span>48H</span>{tx(copy.heroTag, lang)}</div><h1>{tx(copy.heroA, lang)} <em>{tx(copy.heroB, lang)}</em></h1><p>{tx(copy.heroText, lang)}</p><div className="trust-row"><span>{tx(copy.trust1, lang)}</span><span>{tx(copy.trust2, lang)}</span><span>{tx(copy.trust3, lang)}</span></div></div>
        <div className="impact-card"><span className="impact-label">{tx(copy.north, lang)}</span><strong>{tx(copy.northValue, lang)}</strong><p>{tx(copy.northText, lang)}</p><div className="impact-grid"><div><b>48h</b><small>{tx(copy.cycle, lang)}</small></div><div><b>5</b><small>{tx(copy.specialist, lang)}</small></div><div><b>3</b><small>{tx(copy.gates, lang)}</small></div></div></div>
      </section>

      <section className="factory-shell" aria-labelledby="factory-title">
        <div className="factory-head"><div><span className="section-kicker">{tx(copy.live, lang)}</span><h2 id="factory-title">{tx(copy.launch, lang)}</h2></div><div className="scenario-tabs" role="group" aria-label="Scenario">{(Object.keys(scenarios) as ScenarioKey[]).map((key) => <button key={key} className={scenarioKey === key ? "active" : ""} onClick={() => chooseScenario(key)}>{tx(scenarios[key].label, lang)}</button>)}</div></div>
        <div className="factory-grid">
          <div className="challenge-panel">
            <div className="panel-label"><span>{tx(copy.clientChallenge, lang)}</span><b>{tx(scenario.eyebrow, lang)}</b></div>
            <div className="input-mode-tabs" role="group" aria-label="Input type"><button className={inputMode === "challenge" ? "active" : ""} onClick={() => switchInput("challenge")}>{tx(copy.businessInput, lang)}</button><button className={inputMode === "media" ? "active" : ""} onClick={() => switchInput("media")}>{tx(copy.mediaInput, lang)}</button></div>
            {inputMode === "challenge" ? <><label htmlFor="challenge">{tx(copy.question, lang)}</label><textarea id="challenge" value={prompt} onChange={(event) => setPrompt(event.target.value)} rows={8}/><div className="input-meta"><span>{tx(copy.noData, lang)}</span><span>{prompt.length} {tx(copy.characters, lang)}</span></div></> : <div className="media-input"><label className={`upload-zone ${file || sampleRecording ? "has-file" : ""}`}><input type="file" accept="audio/*,video/*,.mp3,.wav,.m4a,.mp4,.mov,.webm" onChange={(e) => handleFile(e.target.files?.[0])}/><span className="upload-icon">↥</span><strong>{file ? file.name : sampleRecording ? tx(copy.sampleName, lang) : tx(copy.uploadTitle, lang)}</strong><small>{file ? `${(file.size / 1024 / 1024).toFixed(1)} MB · ${file.type}` : tx(copy.uploadTypes, lang)}</small><b>{tx(copy.chooseFile, lang)}</b></label><button className="sample-button" onClick={() => { setSampleRecording(true); setFile(null); resetRun(); }}>{tx(copy.sample, lang)}</button><p className="media-notice">{tx(copy.mediaNotice, lang)}</p></div>}
            <button className="run-button" onClick={runFactory} disabled={runState === "running" || !canRun}><span>{runLabel}</span><b>{runState === "running" ? `${progress}%` : "→"}</b></button>
          </div>
          <div className="orchestration-panel">
            <div className="orchestration-head"><span>{tx(copy.orchestration, lang)}</span><small>{runState === "idle" ? tx(copy.ready, lang) : runState === "running" ? tx(copy.progress, lang) : tx(copy.complete, lang)}</small></div><div className="progress-track"><span style={{ width: `${progress}%` }}/></div>
            <div className="agent-list">{agents.map((agent, index) => { const isDone = runState === "done" || index < activeAgent; const isActive = runState === "running" && index === activeAgent; return <div className={`agent-row ${isDone ? "done" : ""} ${isActive ? "active" : ""}`} key={agent.code}><span className="agent-code">{isDone ? "✓" : agent.code}</span><span><strong>{tx(agent.name, lang)}</strong><small>{tx(agent.output, lang)}</small></span><i>{isActive ? tx(copy.working, lang) : isDone ? tx(copy.verified, lang) : tx(copy.queued, lang)}</i></div>; })}</div>
            <div className="approval-gates"><span>{tx(copy.humanGate, lang)} 1<b>{tx(copy.problemGate, lang)}</b></span><span>{tx(copy.humanGate, lang)} 2<b>{tx(copy.valueGate, lang)}</b></span><span>{tx(copy.humanGate, lang)} 3<b>{tx(copy.releaseGate, lang)}</b></span></div>
          </div>
        </div>
      </section>

      <div ref={resultsRef} className={`results ${showResults ? "visible" : ""}`} aria-live="polite">{showResults && <>
        <section className="results-hero"><div><span className="section-kicker">{tx(inputMode === "media" ? copy.generatedMedia : copy.generated, lang)}</span><h2>{tx(scenario.label, lang)}: {tx(scenario.eyebrow, lang)}</h2><p>{tx(copy.decisionReady, lang)}</p></div><div className="result-stamp"><span>5/5</span> {tx(copy.checks, lang)}</div></section>

        {inputMode === "media" && <section className="content-section media-results"><div className="section-title"><div><span>00</span><h3>{tx(copy.recordingInsights, lang)}</h3></div><p>{tx(copy.recordingSub, lang)}</p></div><div className="media-file-summary"><span>▶</span><div><strong>{mediaName}</strong><small>{tx(copy.connectorPending, lang)}</small></div></div><div className="media-insight-grid"><article><span>01</span><h4>{tx(copy.summary, lang)}</h4><p>{tx(copy.summaryText, lang)}</p></article><article><span>02</span><h4>{tx(copy.decisions, lang)}</h4><p>{tx(copy.decisionsText, lang)}</p></article><article><span>03</span><h4>{tx(copy.actions, lang)}</h4><p>{tx(copy.actionsText, lang)}</p></article><article><span>04</span><h4>{tx(copy.risks, lang)}</h4><p>{tx(copy.risksText, lang)}</p></article></div></section>}

        <section className="content-section"><div className="section-title"><div><span>01</span><h3>{tx(copy.signalBrief, lang)}</h3></div><p>{tx(copy.signalSub, lang)}</p></div><div className="signal-grid">{scenario.signals.map((signal, index) => <article className="signal-card" key={index}><span className="signal-index">0{index + 1}</span><h4>{tx(signal.title, lang)}</h4><p>{tx(signal.detail, lang)}</p><small><b>{tx(copy.evidence, lang)}</b>{tx(signal.source, lang)}</small></article>)}</div></section>
        <section className="content-section dark-section"><div className="section-title light"><div><span>02</span><h3>{tx(copy.valuePools, lang)}</h3></div><p>{tx(copy.valueSub, lang)}</p></div><div className="opportunity-list">{scenario.opportunities.map((item, index) => <article key={index}><span className="rank">{index + 1}</span><div><h4>{tx(item.title, lang)}</h4><p>{tx(item.detail, lang)}</p></div><strong>{item.value}</strong><small>{tx(item.confidence, lang)} {tx(copy.confidence, lang)}</small></article>)}</div></section>
        <section className="content-section roi-section"><div className="section-title"><div><span>03</span><h3>{tx(copy.valueCase, lang)}</h3></div><p>{tx(copy.valueCaseSub, lang)}</p></div><div className="roi-grid"><div className="assumption-form"><label>{tx(copy.revenue, lang)}<span>USD millions</span><input type="number" value={revenue} min="1" onChange={(e) => setRevenue(Number(e.target.value))}/></label><label>{tx(copy.leakage, lang)}<span>% of revenue</span><input type="number" value={leakage} min="0" step="0.1" onChange={(e) => setLeakage(Number(e.target.value))}/></label><label>{tx(copy.capture, lang)}<span>% of leakage</span><input type="number" value={capture} min="0" max="100" onChange={(e) => setCapture(Number(e.target.value))}/></label><label>{tx(copy.programCost, lang)}<span>USD millions</span><input type="number" value={cost} min="0.1" step="0.1" onChange={(e) => setCost(Number(e.target.value))}/></label></div><div className="roi-output"><span>{tx(copy.annualValue, lang)}</span><strong>${annualValue.toFixed(1)}M</strong><div><b>{roi}%</b><small>{tx(copy.illustrativeRoi, lang)}</small></div><p>{tx(copy.formula, lang)}</p></div></div></section>
        <section className="content-section" id="architecture"><div className="section-title"><div><span>04</span><h3>{tx(copy.governedAction, lang)}</h3></div><p>{tx(copy.architectureSub, lang)}</p></div><div className="architecture-flow"><div><span>{tx(copy.input, lang)}</span><b>{tx(copy.publicEvidence, lang)}</b><small>{tx(copy.syntheticData, lang)}</small></div><i>→</i><div className="accent-box"><span>{tx(copy.trust, lang)}</span><b>{tx(copy.evidenceGraph, lang)}</b><small>{tx(copy.evidenceGraphSub, lang)}</small></div><i>→</i><div><span>{tx(copy.intelligence, lang)}</span><b>{tx(copy.agentOrchestrator, lang)}</b><small>{tx(copy.orchestratorSub, lang)}</small></div><i>→</i><div><span>{tx(copy.outcome, lang)}</span><b>{tx(copy.pack, lang)}</b><small>{tx(copy.packSub, lang)}</small></div></div><div className="control-strip">{copy.controls.map((item, index) => <span key={index}><b>0{index + 1}</b>{tx(item, lang)}</span>)}</div></section>
        <section className="content-section roadmap-section"><div className="section-title"><div><span>05</span><h3>{tx(copy.path90, lang)}</h3></div><p>{tx(copy.pathSub, lang)}</p></div><div className="roadmap-grid">{scenario.roadmap.map((item, index) => <article key={index}><span>{tx(item.phase, lang)}</span><h4>{tx(item.title, lang)}</h4><p>{tx(item.detail, lang)}</p></article>)}</div></section>
        <section className="closing-banner"><div><span>{tx(copy.theme, lang)}</span><h2>{tx(copy.closing, lang)}</h2></div><button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>{tx(copy.another, lang)}</button></section>
      </>}</div>
      <footer><div><strong>Reinvent-to-Win 48H</strong><span>{tx(copy.footer, lang)}</span></div><p>{tx(copy.disclaimer, lang)}</p></footer>
    </main>
  );
}
