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
  aiTags: Localized[];
  nextQuestion: Localized;
  executiveBet: Localized;
  whyNow: Localized;
  approvalAsk: Localized;
  killCriteria: Localized;
  sponsor: Localized;
  twin: { question: Localized; answer: Localized }[];
  redTeam: { challenge: Localized; response: Localized };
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
    aiTags: [l("Margin", "利润率"), l("Inventory", "库存"), l("Promotion", "促销"), l("No client data", "无客户数据")],
    nextQuestion: l("Which category and two markets have the largest markdown and stock-imbalance exposure?", "哪个品类和两个市场的降价损失与库存失衡最严重？"),
    executiveBet: l("Fund a 30-day Margin Recovery Agent pilot for one category and two markets.", "批准一个品类、两个市场的30天利润恢复智能体试点。"),
    whyNow: l("Margin pressure is immediate, while product, price and inventory signals are already sufficient for a synthetic-data proof.", "利润压力迫在眉睫，同时产品、价格和库存信号已足以支持合成数据验证。"),
    approvalAsk: l("Approve a $120K proof sprint, nominate a commercial owner and agree the margin baseline.", "批准12万美元验证冲刺，指定业务负责人并确认利润基线。"),
    killCriteria: l("Stop if the pilot cannot identify at least 1% addressable leakage with evidence by day 20.", "若第20天仍无法用证据识别至少1%的可改善损失，则停止试点。"),
    sponsor: l("CFO + Chief Commercial Officer", "CFO＋首席商业官"),
    twin: [
      { question: l("What will the CFO challenge?", "CFO最可能质疑什么？"), answer: l("Whether the value is incremental or merely shifted across categories. Use a matched control group and measure realized gross-margin uplift, not recommendations generated.", "价值究竟是新增还是仅在品类间转移。应设置匹配对照组，并衡量实际毛利提升，而不是生成了多少条建议。") },
      { question: l("Why is this different from analytics?", "它与传统分析有什么不同？"), answer: l("Analytics explains variance. The agent continuously connects signals, proposes a recovery action, cites evidence and routes the action to an accountable human for approval.", "传统分析解释差异；智能体持续连接信号、提出恢复行动、引用证据，并将行动路由给有问责权的人审批。") },
      { question: l("Where should we start Monday?", "下周一从哪里开始？"), answer: l("Select one high-markdown category, appoint its commercial owner, freeze the baseline and load four synthetic data products: item, inventory, offer and sales.", "选择一个高降价品类，指定业务负责人，冻结价值基线，并加载商品、库存、促销和销售四个合成数据产品。") },
      { question: l("What could make this fail?", "什么会导致方案失败？"), answer: l("Unclear decision rights and inconsistent promotion definitions. Resolve both before connecting any production data.", "决策权不清以及促销定义不一致。必须在连接任何生产数据前解决这两个问题。") },
    ],
    redTeam: { challenge: l("The apparent margin opportunity may be seasonal mix, not recoverable leakage.", "表面上的利润机会可能来自季节性组合，而非可恢复损失。"), response: l("Use a matched-category counterfactual and require evidence at SKU-market-week grain before funding scale.", "采用匹配品类反事实，并要求在SKU－市场－周粒度形成证据后才批准扩展。") },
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
    aiTags: [l("Downtime", "停机"), l("Quality", "质量"), l("Multi-site", "多工厂"), l("Human-led", "人工主导")],
    nextQuestion: l("Which asset family has the highest combined downtime cost and repeat-failure rate?", "哪类设备的停机成本与重复故障率组合最高？"),
    executiveBet: l("Launch a 30-day Reliability Orchestrator proof on one critical asset family.", "针对一类关键设备启动30天可靠性编排智能体验证。"),
    whyNow: l("Maintenance evidence exists but expert reasoning is trapped in people and disconnected logs.", "维修证据已经存在，但专家推理仍沉淀在个人经验和割裂日志中。"),
    approvalAsk: l("Approve one plant, one asset family and protected time from a reliability engineer.", "批准一个工厂、一类设备，并保障可靠性工程师的投入时间。"),
    killCriteria: l("Stop if the agent cannot reproduce three known root-cause decisions with traceable evidence.", "若智能体无法用可追溯证据复现三个已知根因决策，则停止试点。"),
    sponsor: l("COO + VP Manufacturing", "COO＋制造副总裁"),
    twin: [
      { question: l("What will the COO challenge?", "COO最可能质疑什么？"), answer: l("Whether recommendations will change uptime or just add another dashboard. Measure avoided downtime hours and action acceptance by supervisors.", "建议究竟能改善开机率，还是只增加一个看板。应衡量避免的停机小时和主管行动采纳率。") },
      { question: l("Why is this different from predictive maintenance?", "它与预测性维护有什么不同？"), answer: l("Prediction flags risk. The orchestrator assembles sensor, work-order and expert context, proposes a governed action and captures the decision rationale for reuse.", "预测模型标记风险；编排智能体整合传感器、工单和专家上下文，提出受控行动，并沉淀决策理由供复用。") },
      { question: l("Where should we start Monday?", "下周一从哪里开始？"), answer: l("Pick a bottleneck asset family, replay ten historical failures and ask two senior engineers to score the evidence and recommendations.", "选择瓶颈设备，回放十次历史故障，并请两名资深工程师对证据和建议评分。") },
      { question: l("What could make this fail?", "什么会导致方案失败？"), answer: l("Inconsistent failure codes and no owner for acting on recommendations. Fix the operating model before scaling models.", "故障编码不一致，且没有建议执行负责人。应先修复运营模式，再扩展模型。") },
    ],
    redTeam: { challenge: l("Historical maintenance data may encode local habits rather than true root causes.", "历史维修数据可能记录的是本地习惯，而非真实根因。"), response: l("Separate observed events from engineer judgments and require cross-plant expert review for reusable patterns.", "区分观测事件与工程师判断，并要求跨工厂专家审阅可复用模式。") },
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
    aiTags: [l("Service", "客户服务"), l("Productivity", "生产力"), l("Privacy", "隐私"), l("Conduct", "行为合规")],
    nextQuestion: l("Which service journey has high handling time, stable policy and low conduct risk?", "哪条服务旅程同时具备高处理时长、稳定政策和较低行为风险？"),
    executiveBet: l("Prove a human-reviewed Service Resolution Agent on one low-risk journey.", "在一条低风险服务旅程上验证人工复核的服务解决智能体。"),
    whyNow: l("Employees lose time assembling context, while policy evidence and approval boundaries can be made explicit.", "员工大量时间耗费在拼接上下文，而政策证据和审批边界可以被显式化。"),
    approvalAsk: l("Approve one journey, synthetic cases, compliance review and a named service owner.", "批准一条旅程、合成案例、合规审阅以及明确的服务负责人。"),
    killCriteria: l("Stop if policy citation accuracy is below 95% or reviewers cannot explain every recommendation.", "若政策引用准确率低于95%，或审阅人无法解释每条建议，则停止试点。"),
    sponsor: l("COO + Chief Risk Officer", "COO＋首席风险官"),
    twin: [
      { question: l("What will Risk challenge?", "风险管理最可能质疑什么？"), answer: l("Whether speed gains weaken conduct controls. Make policy citations, confidence, reviewer identity and exceptions mandatory evidence for every case.", "效率提升是否削弱行为控制。应将政策引用、置信度、审阅人身份和例外记录设为每个案例的强制证据。") },
      { question: l("Why is this different from a chatbot?", "它与聊天机器人有什么不同？"), answer: l("A chatbot answers. The resolution agent assembles case context, checks policy, proposes an action, records evidence and stops at an explicit approval boundary.", "聊天机器人负责回答；解决智能体拼接案例上下文、核验政策、提出行动、记录证据，并在明确审批边界前停止。") },
      { question: l("Where should we start Monday?", "下周一从哪里开始？"), answer: l("Choose a low-risk, high-volume inquiry, create 50 synthetic cases and have service and compliance reviewers score every recommendation.", "选择低风险、高频咨询，创建50个合成案例，并由服务与合规审阅人逐条评分。") },
      { question: l("What could make this fail?", "什么会导致方案失败？"), answer: l("Policies without effective dates or ownership. No agent should act on content that lacks provenance and an accountable owner.", "政策缺少生效日期或负责人。任何缺乏来源与问责人的内容都不应被智能体用于行动。") },
    ],
    redTeam: { challenge: l("Productivity gains may come from shifting review effort downstream, increasing hidden risk cost.", "生产力提升可能只是把审阅工作后移，从而增加隐性风险成本。"), response: l("Measure end-to-end resolution time together with exception rate, rework and control breaches.", "同时衡量端到端解决时长、例外率、返工率和控制违规。") },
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

const sampleTranscripts: Record<ScenarioKey, Localized> = {
  retail: l(
    "CFO: Margin is down 120 basis points and we cannot fund another open-ended AI pilot. Commercial Director: Seasonal categories show the largest markdown exposure, especially in two markets. CIO: We can provide synthetic item, inventory, offer and sales data, but production access needs approval. Risk Lead: Every recommendation must cite the source and stop before a price change. Decision: validate one category in two markets for 30 days. Action: Finance owns the baseline by day 3; Data provides synthetic products by day 7; Commercial approves pilot actions.",
    "CFO：毛利率下降了120个基点，我们不能再批准没有边界的AI试点。商业总监：季节性品类的降价损失最大，尤其集中在两个市场。CIO：我们可以提供商品、库存、促销和销售合成数据，但生产数据访问需要审批。风险负责人：每条建议必须引用来源，并在价格变更前停止。决策：在两个市场验证一个品类，周期30天。行动：财务在第3天前确认基线；数据团队在第7天前提供合成数据产品；商业负责人审批试点行动。",
  ),
  manufacturing: l(
    "COO: One bottleneck asset family is driving repeat downtime across two plants. Reliability Lead: Failure codes are inconsistent, but we have ten historical cases with engineer notes. CIO: Sensor events and work orders can be replayed with masked identifiers. Safety Lead: AI may recommend diagnostics, but engineers must approve every intervention. Decision: run a 30-day proof on one asset family. Action: Operations selects cases; Data aligns event timestamps; Engineering scores root-cause recommendations.",
    "COO：一类瓶颈设备在两个工厂持续造成重复停机。可靠性负责人：故障编码不一致，但我们有十个包含工程师记录的历史案例。CIO：传感器事件和工单可以使用脱敏标识回放。安全负责人：AI可以推荐诊断方案，但每次干预必须由工程师批准。决策：针对一类设备运行30天验证。行动：运营团队选择案例；数据团队对齐事件时间；工程团队对根因建议评分。",
  ),
  financial: l(
    "COO: Service handling time is rising for a high-volume, low-risk inquiry. Service Lead: Employees search across policy and product content before answering. Risk Lead: Policy citations, confidence and reviewer identity must be captured for every case. CIO: We can create 50 synthetic journeys without customer data. Decision: test a human-reviewed resolution agent. Action: Service defines the baseline; Compliance approves policy sources; Data creates synthetic cases; reviewers score every recommendation.",
    "COO：一类高频、低风险咨询的服务处理时长持续上升。服务负责人：员工回答前需要跨系统查找政策和产品内容。风险负责人：每个案例都必须记录政策引用、置信度和审阅人身份。CIO：我们可以在不使用客户数据的情况下创建50条合成旅程。决策：测试人工复核的服务解决智能体。行动：服务团队定义基线；合规团队批准政策来源；数据团队创建合成案例；审阅人逐条评分。",
  ),
};

const copy = {
  subtitle: l("Agentic AI Client Value Factory", "智能体AI客户价值工厂"),
  prototype: l("GitHub-ready prototype", "GitHub就绪原型"),
  how: l("How it works", "工作原理"),
  heroTag: l("AI REINVENTION COMMAND CENTER", "AI重塑决策指挥中心"),
  heroA: l("Turn scattered signals into a", "将分散信号转化为"),
  heroB: l("boardroom-ready AI bet.", "管理层可决策的AI投资。"),
  heroText: l("An AI value twin challenges the problem, orchestrates specialist agents, simulates the economics and produces one evidence-backed decision—before any confidential data is needed.", "AI价值分身主动质疑问题、编排专业智能体、模拟业务价值，并在无需机密数据的前提下形成一项有证据支持的管理决策。"),
  trust1: l("Public + synthetic data", "公开＋合成数据"), trust2: l("Human approval gates", "人工审批控制"), trust3: l("Evidence-level traceability", "证据级可追溯性"),
  north: l("North Star", "北极星指标"), northValue: l("Client-validated AI value proofs", "客户认可的AI价值验证"), northText: l("Created per month, not prompts generated.", "衡量每月形成的价值验证，而不是生成的提示词数量。"),
  cycle: l("target cycle", "目标周期"), specialist: l("specialist agents", "专业智能体"), gates: l("human gates", "人工审批点"),
  live: l("LIVE AI WORKSPACE", "实时AI工作台"), launch: l("Frame the opportunity with AI", "让AI重构业务机会"),
  businessInput: l("Business challenge", "业务问题"), mediaInput: l("Audio / screen recording", "音频／录屏"),
  clientChallenge: l("CLIENT CHALLENGE", "客户挑战"), question: l("What outcome does the client need?", "客户需要实现什么业务成果？"),
  noData: l("No confidential or personal data", "不得包含机密或个人数据"), characters: l("characters", "字符"),
  aiUnderstanding: l("AI understanding", "AI实时理解"), contextScore: l("Context quality", "上下文质量"), detected: l("Detected signals", "已识别信号"), nextBest: l("Next-best question", "下一最佳追问"),
  enrichKpi: l("+ KPI baseline", "+ KPI基线"), enrichOwner: l("+ Decision owner", "+ 决策负责人"), enrichControl: l("+ Control boundary", "+ 控制边界"),
  enrichmentKpi: l("Success must be measured against an agreed KPI baseline.", "成功必须以双方确认的KPI基线衡量。"), enrichmentOwner: l("A named business owner must approve material actions.", "重要行动必须由明确的业务负责人审批。"), enrichmentControl: l("The first proof must use public or synthetic data only.", "首次验证必须仅使用公开或合成数据。"),
  uploadTitle: l("Drop or choose an audio / video file", "拖入或选择音频／视频文件"), uploadTypes: l("MP3, WAV, M4A, MP4, MOV or WEBM · processed locally in this prototype", "支持MP3、WAV、M4A、MP4、MOV或WEBM · 本原型仅在本地处理"),
  chooseFile: l("Choose file", "选择文件"), sample: l("Use synthetic sample recording", "使用合成示例录音"), sampleName: l("Retail_margin_workshop_sample.mp4", "零售利润工作坊_示例录屏.mp4"),
  orTranscript: l("OR PASTE A TRANSCRIPT", "或粘贴会议转写文本"), transcriptPlaceholder: l("Paste a meeting transcript with decisions, objections, actions and owners...", "粘贴包含决策、异议、行动和负责人的会议转写文本……"), transcriptReady: l("Transcript intelligence ready", "会议转写分析就绪"),
  mediaNotice: l("Demo mode: file metadata stays in your browser. Production transcription requires an approved speech service; GitHub Copilot analyzes the resulting transcript.", "演示模式：文件元数据仅保留在浏览器中。生产环境转写需接入公司批准的语音服务，再由GitHub Copilot分析转写文本。"),
  generate: l("Generate proof of value", "生成价值验证"), analyze: l("Analyze recording", "分析录音／录屏"), orchestrating: l("Orchestrating agents", "正在编排智能体"), runAgain: l("Run again", "重新运行"),
  orchestration: l("AGENT ORCHESTRATION", "智能体编排"), ready: l("Ready", "就绪"), progress: l("In progress", "处理中"), complete: l("Complete", "完成"),
  reasoningLive: l("LIVE REASONING", "实时推理轨迹"), waitingSignal: l("Waiting for a business signal. The AI will show what it understood, challenged and produced.", "等待业务信号。AI将在这里展示它理解了什么、质疑了什么、形成了什么。"), converged: l("Five agents converged on one fundable 30-day bet with explicit stop criteria.", "五个智能体已收敛为一个可投资的30天方案，并明确停止条件。"),
  queued: l("Queued", "等待中"), working: l("Working", "处理中"), verified: l("Verified", "已验证"),
  problemGate: l("Problem", "问题"), valueGate: l("Value", "价值"), releaseGate: l("Release", "发布"), humanGate: l("Human gate", "人工审批"),
  generated: l("VALUE PROOF GENERATED", "价值验证已生成"), generatedMedia: l("RECORDING ANALYSIS + VALUE PROOF GENERATED", "录音分析及价值验证已生成"),
  decisionReady: l("A decision-ready opportunity pack built from governed evidence and explicit assumptions.", "基于受治理证据和明确假设生成的决策级机会方案包。"), checks: l("control checks passed", "项控制检查通过"),
  executiveDecision: l("AI EXECUTIVE DECISION", "AI高管决策简报"), recommendedBet: l("Recommended bet", "建议投资方向"), whyNowLabel: l("Why now", "为什么是现在"), approveLabel: l("Decision required", "需要批准的事项"), killLabel: l("Stop / scale rule", "停止／扩展规则"), sponsorLabel: l("Executive sponsor", "高管发起人"),
  readiness: l("Decision readiness", "决策就绪度"), firstValue: l("Time to first value", "首次价值时间"), proofCost: l("Proof investment", "验证投资"),
  copyBrief: l("Copy executive brief", "复制高管简报"), copied: l("Brief copied", "简报已复制"), downloadPack: l("Download decision pack", "下载决策包"),
  valueTwin: l("Ask the AI Value Twin", "向AI价值分身追问"), valueTwinSub: l("Challenge the proposal from the CFO, COO, CIO or Risk perspective before the meeting.", "在会议前，从CFO、COO、CIO或风险管理视角质疑方案。"), twinPrompt: l("Executive challenge", "管理层追问"), twinAnswer: l("Value Twin response", "价值分身回答"),
  councilTitle: l("AI Agent Council", "AI管理层智能体委员会"), councilSub: l("Four executive lenses debate the same proposal before a human makes the investment decision.", "四种管理层视角围绕同一方案辩论，再由人作出投资决策。"), councilConsensus: l("Council consensus", "委员会共识"), fundGuardrails: l("FUND WITH GUARDRAILS", "在控制条件下投资"), councilVote: l("3 of 4 recommend proceeding", "4个角色中3个建议推进"), deliberation: l("Agent deliberation", "智能体论证"), evidenceDemand: l("Evidence demanded", "要求补充的证据"),
  conditionalGo: l("CONDITIONAL GO", "有条件支持"), proceed: l("PROCEED", "建议推进"), guarded: l("GUARDED", "谨慎推进"),
  valueLens: l("Value & capital discipline", "价值与资本纪律"), operatingLens: l("Operating adoption", "运营采纳"), technologyLens: l("Digital core readiness", "数字核心就绪度"), riskLens: l("Responsible AI", "负责任AI"),
  cfoEvidence: l("Counterfactual baseline and realized value telemetry", "反事实基线与实际价值监测"), cooEvidence: l("Named owner and action acceptance rate", "明确负责人和行动采纳率"), cioEvidence: l("Governed data products, lineage and access boundary", "受治理数据产品、血缘与访问边界"), riskEvidence: l("Source citations, exceptions and human approvals", "来源引用、例外记录和人工审批"),
  redTeamTitle: l("AI red-team challenge", "AI红队挑战"), mitigation: l("Evidence required to proceed", "继续推进所需证据"),
  recordingInsights: l("Recording intelligence", "录音／录屏智能分析"), recordingSub: l("Convert conversations into decisions, actions, risks and evidence.", "将对话转化为决策、行动、风险和证据。"),
  summary: l("Executive summary", "管理层摘要"), summaryText: l("The client needs a fast, evidence-backed path from margin pressure to a measurable AI proof of value.", "客户需要一条从利润压力快速走向可衡量AI价值验证的证据化路径。"),
  decisions: l("Decisions captured", "已识别决策"), decisionsText: l("Prioritize one category and two markets; use synthetic data for the first demonstration.", "优先选择一个品类和两个市场，首次演示使用合成数据。"),
  actions: l("Actions identified", "已识别行动"), actionsText: l("Confirm KPI baseline, nominate business owner and prepare the 30-day proof sprint.", "确认KPI基线、指定业务负责人并准备30天验证冲刺。"),
  risks: l("Risks flagged", "已识别风险"), risksText: l("No client data in the contest demo; validate value assumptions before external use.", "比赛Demo不得使用客户数据；对外使用前必须验证价值假设。"),
  connectorPending: l("Prototype interpretation layer · approved transcription connector pending", "原型分析层 · 待接入公司批准的转写服务"),
  actionRegister: l("AI decision & action register", "AI决策与行动台账"), registerSub: l("Every meeting insight becomes an owned action or an explicit open risk.", "每条会议洞察都转化为有人负责的行动或明确的开放风险。"), itemType: l("Type", "类型"), itemDetail: l("Extracted item", "提取内容"), itemOwner: l("Owner", "负责人"), itemStatus: l("Status", "状态"), decision: l("Decision", "决策"), nextAction: l("Action", "行动"), openRisk: l("Risk", "风险"), agreed: l("Agreed", "已确认"), dueDay3: l("Due day 3", "第3天到期"), open: l("Open", "开放"), programLead: l("Program lead", "项目负责人"), riskOwner: l("Risk owner", "风险负责人"),
  signalBrief: l("Client signal brief", "客户信号摘要"), signalSub: l("Facts, judgments and assumptions remain visibly separated.", "明确区分事实、初步判断和待验证假设。"), evidence: l("Evidence", "证据"),
  valuePools: l("Prioritized value pools", "优先价值池"), valueSub: l("Value ranges are hypotheses to validate, not guaranteed outcomes.", "价值区间是需要验证的假设，并非承诺结果。"), confidence: l("confidence", "置信度"),
  valueCase: l("AI value scenario lab", "AI价值情景实验室"), valueCaseSub: l("Stress-test adoption and data readiness—not just a headline ROI.", "不仅看表面ROI，还要压力测试采纳率和数据就绪度。"),
  revenue: l("Annual revenue base", "年度收入基数"), leakage: l("Addressable leakage", "可改善损失"), capture: l("Year-one capture", "首年价值捕获"), programCost: l("Program cost", "项目成本"),
  annualValue: l("Illustrative annual value", "示例年度价值"), illustrativeRoi: l("illustrative year-one ROI", "示例首年ROI"), formula: l("Formula: revenue × addressable leakage × capture rate. Excludes benefits not yet evidenced.", "公式：收入×可改善损失×价值捕获率。未计入尚无证据支持的收益。"),
  adoption: l("Expected adoption", "预期业务采纳率"), dataReadiness: l("Data readiness", "数据就绪度"), grossPotential: l("Gross potential", "理论价值潜力"), realizedValue: l("Risk-adjusted value", "风险调整后价值"),
  governedAction: l("From signal to governed action", "从信号到受治理行动"), architectureSub: l("The data architecture is the trust layer—not the headline.", "数据架构是信任基础，而不是方案标题。"),
  input: l("INPUT", "输入"), publicEvidence: l("Public evidence", "公开证据"), syntheticData: l("Synthetic operating data", "合成运营数据"), trust: l("TRUST", "信任"), evidenceGraph: l("Value Evidence Graph", "价值证据图谱"), evidenceGraphSub: l("Sources · KPIs · assumptions · lineage", "来源 · KPI · 假设 · 血缘"), intelligence: l("INTELLIGENCE", "智能"), agentOrchestrator: l("Agent orchestrator", "智能体编排器"), orchestratorSub: l("Signal · value · architecture · prototype · risk", "信号 · 价值 · 架构 · 原型 · 风险"), outcome: l("OUTCOME", "输出"), pack: l("Value proof pack", "价值验证包"), packSub: l("Demo · ROI · blueprint · roadmap", "演示 · ROI · 蓝图 · 路线图"),
  controls: [l("Source provenance", "来源追溯"), l("Metric contracts", "指标契约"), l("Human approvals", "人工审批"), l("Agent audit log", "智能体审计日志"), l("Responsible AI", "负责任AI")],
  learningTitle: l("Value Memory: prove, learn, scale", "价值记忆：验证、学习、规模化"), learningSub: l("The system remembers approved patterns and actual outcomes so every next proof starts smarter.", "系统沉淀已批准模式和实际结果，让下一次价值验证从更高起点开始。"),
  observe: l("Observe", "观测"), observeText: l("Capture the baseline, action and accountable human.", "记录基线、行动及问责人。"), compare: l("Compare", "对比"), compareText: l("Measure actual outcome against a counterfactual.", "将实际结果与反事实进行比较。"), learn: l("Learn", "学习"), learnText: l("Store approved evidence, exceptions and reusable patterns.", "沉淀已批准证据、例外和可复用模式。"), scale: l("Scale", "扩展"), scaleText: l("Release only when value and controls pass thresholds.", "仅在价值与控制均达标时扩展。"),
  scaleReadiness: l("Scale readiness", "规模化就绪度"), dataFoundation: l("Data foundation", "数据基础"), decisionRights: l("Decision rights", "决策权责"), humanAdoption: l("Human adoption", "人员采纳"), copilotReady: l("GitHub Copilot Custom Agent ready", "GitHub Copilot专用智能体已就绪"),
  path90: l("90-day path to measurable value", "90天可衡量价值路径"), pathSub: l("Start narrow, prove value, then reuse the platform pattern.", "小范围启动、验证价值，再复用平台模式。"),
  theme: l("REINVENT FOR POSSIBLE", "重塑非凡"), closing: l("Move from AI ideas to client outcomes—at speed.", "让AI创意快速转化为客户成果。"), another: l("Build another value proof ↑", "创建另一个价值验证 ↑"),
  footer: l("Competition prototype · Built with GitHub Copilot", "比赛原型 · 使用GitHub Copilot构建"), disclaimer: l("Demonstration only. All figures are illustrative and use public or synthetic information.", "仅用于演示。所有数字均为示例，并仅使用公开或合成信息。"),
};

const agents = [
  { code: "01", name: l("Signal Agent", "信号智能体"), output: l("Evidence-backed client signals", "提取有证据支持的客户信号"), thinking: l("Separating observed facts, management judgments and untested assumptions.", "正在区分已确认事实、管理判断和待验证假设。") },
  { code: "02", name: l("Value Agent", "价值智能体"), output: l("Prioritized value pools & KPIs", "识别价值池并定义KPI"), thinking: l("Testing value pools against CFO metrics and counterfactual baselines.", "正在使用CFO指标与反事实基线检验价值池。") },
  { code: "03", name: l("Architecture Agent", "架构智能体"), output: l("Data, AI & control blueprint", "生成数据、AI及控制蓝图"), thinking: l("Designing the minimum trusted data products, lineage and approval boundaries.", "正在设计最小可信数据产品、血缘和审批边界。") },
  { code: "04", name: l("Prototype Agent", "原型智能体"), output: l("Demo-ready workflow", "构建可演示工作流"), thinking: l("Converting the highest-value decision into a 30-day human-led proof.", "正在将最高价值决策转化为30天人工主导验证。") },
  { code: "05", name: l("Risk Agent", "风险智能体"), output: l("Traceability & safety checks", "执行可追溯与安全检查"), thinking: l("Red-teaming the business case and defining explicit stop / scale rules.", "正在对商业案例进行红队检验并定义停止／扩展规则。") },
];

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [scenarioKey, setScenarioKey] = useState<ScenarioKey>("retail");
  const [inputMode, setInputMode] = useState<InputMode>("challenge");
  const [prompt, setPrompt] = useState(tx(scenarios.retail.prompt, "en"));
  const [file, setFile] = useState<{ name: string; size: number; type: string } | null>(null);
  const [sampleRecording, setSampleRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [activeAgent, setActiveAgent] = useState(-1);
  const [runState, setRunState] = useState<"idle" | "running" | "done">("idle");
  const [showResults, setShowResults] = useState(false);
  const [revenue, setRevenue] = useState(2400);
  const [leakage, setLeakage] = useState(1.2);
  const [capture, setCapture] = useState(12);
  const [cost, setCost] = useState(0.9);
  const [adoption, setAdoption] = useState(65);
  const [dataReadiness, setDataReadiness] = useState(70);
  const [selectedTwinQuestion, setSelectedTwinQuestion] = useState(0);
  const [selectedCouncilMember, setSelectedCouncilMember] = useState(0);
  const [copied, setCopied] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const scenario = scenarios[scenarioKey];

  const contextScore = useMemo(() => Math.min(96, 46 + Math.round(prompt.trim().length / 8) + (/[0-9%$]/.test(prompt) ? 8 : 0)), [prompt]);
  const meetingConfidence = useMemo(() => Math.min(96, 68 + Math.round(transcript.trim().length / 28)), [transcript]);
  const activeContextScore = inputMode === "media" ? meetingConfidence : contextScore;
  const grossPotential = useMemo(() => revenue * (leakage / 100) * (capture / 100), [revenue, leakage, capture]);
  const annualValue = useMemo(() => grossPotential * (adoption / 100) * (0.55 + dataReadiness / 100 * 0.45), [grossPotential, adoption, dataReadiness]);
  const roi = useMemo(() => (cost > 0 ? Math.round(((annualValue - cost) / cost) * 100) : 0), [annualValue, cost]);
  const decisionReadiness = useMemo(() => Math.min(94, Math.round(48 + activeContextScore * 0.18 + adoption * 0.13 + dataReadiness * 0.18)), [activeContextScore, adoption, dataReadiness]);
  const scaleReadiness = useMemo(() => Math.round((decisionReadiness + adoption + dataReadiness) / 3), [decisionReadiness, adoption, dataReadiness]);
  const progress = runState === "done" ? 100 : activeAgent < 0 ? 6 : Math.min(94, (activeAgent + 1) * 19);
  const canRun = inputMode === "challenge" ? Boolean(prompt.trim()) : Boolean(file || sampleRecording || transcript.trim());

  const councilMembers = [
    { role: "CFO", lens: copy.valueLens, vote: copy.conditionalGo, score: 82, argument: scenario.whyNow, evidence: copy.cfoEvidence },
    { role: "COO", lens: copy.operatingLens, vote: copy.proceed, score: 88, argument: scenario.executiveBet, evidence: copy.cooEvidence },
    { role: "CIO", lens: copy.technologyLens, vote: copy.conditionalGo, score: dataReadiness, argument: scenario.nextQuestion, evidence: copy.cioEvidence },
    { role: "RISK", lens: copy.riskLens, vote: copy.guarded, score: 76, argument: scenario.redTeam.challenge, evidence: copy.riskEvidence },
  ];

  function changeLanguage(next: Lang) {
    if (prompt === tx(scenario.prompt, lang)) setPrompt(tx(scenario.prompt, next));
    if (transcript === tx(sampleTranscripts[scenarioKey], lang)) setTranscript(tx(sampleTranscripts[scenarioKey], next));
    setLang(next);
    document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
  }

  function chooseScenario(key: ScenarioKey) {
    setScenarioKey(key);
    setPrompt(tx(scenarios[key].prompt, lang));
    setSelectedTwinQuestion(0);
    setSelectedCouncilMember(0);
    if (sampleRecording || transcript === tx(sampleTranscripts[scenarioKey], lang)) setTranscript(tx(sampleTranscripts[key], lang));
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
    setTranscript("");
    resetRun();
  }

  function useSampleTranscript() {
    setSampleRecording(true);
    setFile(null);
    setTranscript(tx(sampleTranscripts[scenarioKey], lang));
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

  function enrichPrompt(text: Localized) {
    const addition = tx(text, lang);
    if (!prompt.includes(addition)) setPrompt((current) => `${current.trim()} ${addition}`.trim());
  }

  async function copyExecutiveBrief() {
    const brief = [
      `${tx(copy.recommendedBet, lang)}: ${tx(scenario.executiveBet, lang)}`,
      `${tx(copy.whyNowLabel, lang)}: ${tx(scenario.whyNow, lang)}`,
      `${tx(copy.approveLabel, lang)}: ${tx(scenario.approvalAsk, lang)}`,
      `${tx(copy.killLabel, lang)}: ${tx(scenario.killCriteria, lang)}`,
      `${tx(copy.sponsorLabel, lang)}: ${tx(scenario.sponsor, lang)}`,
    ].join("\n");
    await navigator.clipboard.writeText(brief);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  function downloadDecisionPack() {
    const payload = {
      generatedAt: new Date().toISOString(),
      scenario: tx(scenario.label, lang),
      recommendation: tx(scenario.executiveBet, lang),
      whyNow: tx(scenario.whyNow, lang),
      approvalRequired: tx(scenario.approvalAsk, lang),
      stopScaleRule: tx(scenario.killCriteria, lang),
      executiveSponsor: tx(scenario.sponsor, lang),
      decisionReadiness,
      scaleReadiness,
      economics: { grossPotentialUSDm: Number(grossPotential.toFixed(2)), riskAdjustedValueUSDm: Number(annualValue.toFixed(2)), yearOneROI: roi, adoption, dataReadiness },
      meetingIntelligence: inputMode === "media" ? { source: mediaName, transcriptConfidence: meetingConfidence, transcript, actionRegister: true } : undefined,
      agentCouncil: { consensus: tx(copy.fundGuardrails, lang), vote: tx(copy.councilVote, lang), members: councilMembers.map((member) => ({ role: member.role, lens: tx(member.lens, lang), vote: tx(member.vote, lang), evidenceDemanded: tx(member.evidence, lang) })) },
      copilotAssets: [".github/copilot-instructions.md", ".github/agents/value-twin.agent.md", ".github/prompts/generate-value-proof.prompt.md"],
      evidence: scenario.signals.map((signal) => ({ signal: tx(signal.title, lang), source: tx(signal.source, lang) })),
      note: tx(copy.disclaimer, lang),
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `reinvent-to-win-${scenarioKey}-decision-pack.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  const runLabel = runState === "running" ? tx(copy.orchestrating, lang) : runState === "done" ? tx(copy.runAgain, lang) : inputMode === "media" ? tx(copy.analyze, lang) : tx(copy.generate, lang);
  const mediaName = file?.name || (transcript.trim() ? tx(copy.transcriptReady, lang) : tx(copy.sampleName, lang));
  const reasoningText = runState === "idle" ? tx(copy.waitingSignal, lang) : runState === "done" ? tx(copy.converged, lang) : tx(agents[Math.max(activeAgent, 0)].thinking, lang);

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
            {inputMode === "challenge" ? <><label htmlFor="challenge">{tx(copy.question, lang)}</label><textarea id="challenge" value={prompt} onChange={(event) => setPrompt(event.target.value)} rows={7}/><div className="input-meta"><span>{tx(copy.noData, lang)}</span><span>{prompt.length} {tx(copy.characters, lang)}</span></div><div className="enrichment-row"><button onClick={() => enrichPrompt(copy.enrichmentKpi)}>{tx(copy.enrichKpi, lang)}</button><button onClick={() => enrichPrompt(copy.enrichmentOwner)}>{tx(copy.enrichOwner, lang)}</button><button onClick={() => enrichPrompt(copy.enrichmentControl)}>{tx(copy.enrichControl, lang)}</button></div></> : <div className="media-input">
              <label className={`upload-zone compact ${file ? "has-file" : ""}`}><input type="file" accept="audio/*,video/*,.mp3,.wav,.m4a,.mp4,.mov,.webm" onChange={(e) => handleFile(e.target.files?.[0])}/><span className="upload-icon">↥</span><strong>{file ? file.name : tx(copy.uploadTitle, lang)}</strong><small>{file ? `${(file.size / 1024 / 1024).toFixed(1)} MB · ${file.type}` : tx(copy.uploadTypes, lang)}</small><b>{tx(copy.chooseFile, lang)}</b></label>
              <div className="transcript-divider"><span>{tx(copy.orTranscript, lang)}</span></div>
              <textarea className="transcript-input" value={transcript} onChange={(event) => { setTranscript(event.target.value); setSampleRecording(false); setFile(null); resetRun(); }} placeholder={tx(copy.transcriptPlaceholder, lang)} rows={6}/>
              <button className="sample-button" onClick={useSampleTranscript}>{tx(copy.sample, lang)}</button>
              {transcript.trim() && <div className="transcript-status"><span>AI</span><b>{tx(copy.transcriptReady, lang)}</b><small>{meetingConfidence}% {tx(copy.contextScore, lang)}</small></div>}
              <p className="media-notice">{tx(copy.mediaNotice, lang)}</p>
            </div>}
            <div className="ai-context-lens">
              <div className="ai-lens-head"><span><i /> {tx(copy.aiUnderstanding, lang)}</span><b>{activeContextScore}% {tx(copy.contextScore, lang)}</b></div>
              <div className="detected-tags"><small>{tx(copy.detected, lang)}</small>{scenario.aiTags.map((tag, index) => <span key={index}>{tx(tag, lang)}</span>)}</div>
              <div className="next-question"><small>{tx(copy.nextBest, lang)}</small><p>{tx(scenario.nextQuestion, lang)}</p></div>
            </div>
            <button className="run-button" onClick={runFactory} disabled={runState === "running" || !canRun}><span>{runLabel}</span><b>{runState === "running" ? `${progress}%` : "→"}</b></button>
          </div>
          <div className="orchestration-panel">
            <div className="orchestration-head"><span>{tx(copy.orchestration, lang)}</span><small>{runState === "idle" ? tx(copy.ready, lang) : runState === "running" ? tx(copy.progress, lang) : tx(copy.complete, lang)}</small></div><div className="progress-track"><span style={{ width: `${progress}%` }}/></div>
            <div className="agent-list">{agents.map((agent, index) => { const isDone = runState === "done" || index < activeAgent; const isActive = runState === "running" && index === activeAgent; return <div className={`agent-row ${isDone ? "done" : ""} ${isActive ? "active" : ""}`} key={agent.code}><span className="agent-code">{isDone ? "✓" : agent.code}</span><span><strong>{tx(agent.name, lang)}</strong><small>{tx(agent.output, lang)}</small></span><i>{isActive ? tx(copy.working, lang) : isDone ? tx(copy.verified, lang) : tx(copy.queued, lang)}</i></div>; })}</div>
            <div className={`reasoning-console ${runState === "running" ? "thinking" : ""}`}><div><span className="reasoning-pulse" /><b>{tx(copy.reasoningLive, lang)}</b></div><p>{reasoningText}</p></div>
            <div className="approval-gates"><span>{tx(copy.humanGate, lang)} 1<b>{tx(copy.problemGate, lang)}</b></span><span>{tx(copy.humanGate, lang)} 2<b>{tx(copy.valueGate, lang)}</b></span><span>{tx(copy.humanGate, lang)} 3<b>{tx(copy.releaseGate, lang)}</b></span></div>
          </div>
        </div>
      </section>

      <div ref={resultsRef} className={`results ${showResults ? "visible" : ""}`} aria-live="polite">{showResults && <>
        <section className="results-hero"><div><span className="section-kicker">{tx(inputMode === "media" ? copy.generatedMedia : copy.generated, lang)}</span><h2>{tx(scenario.label, lang)}: {tx(scenario.eyebrow, lang)}</h2><p>{tx(copy.decisionReady, lang)}</p></div><div className="result-stamp"><span>5/5</span> {tx(copy.checks, lang)}</div></section>

        {inputMode === "media" && <section className="content-section media-results">
          <div className="section-title"><div><span>00</span><h3>{tx(copy.recordingInsights, lang)}</h3></div><p>{tx(copy.recordingSub, lang)}</p></div>
          <div className="media-file-summary"><span>▶</span><div><strong>{mediaName}</strong><small>{tx(copy.connectorPending, lang)} · {meetingConfidence}%</small></div></div>
          <div className="media-insight-grid"><article><span>01</span><h4>{tx(copy.summary, lang)}</h4><p>{tx(copy.summaryText, lang)}</p></article><article><span>02</span><h4>{tx(copy.decisions, lang)}</h4><p>{tx(copy.decisionsText, lang)}</p></article><article><span>03</span><h4>{tx(copy.actions, lang)}</h4><p>{tx(copy.actionsText, lang)}</p></article><article><span>04</span><h4>{tx(copy.risks, lang)}</h4><p>{tx(copy.risksText, lang)}</p></article></div>
          <div className="action-register"><div className="register-head"><div><span>AI</span><h4>{tx(copy.actionRegister, lang)}</h4></div><p>{tx(copy.registerSub, lang)}</p></div><div className="register-table"><div className="register-row header"><span>{tx(copy.itemType, lang)}</span><span>{tx(copy.itemDetail, lang)}</span><span>{tx(copy.itemOwner, lang)}</span><span>{tx(copy.itemStatus, lang)}</span></div><div className="register-row"><b>{tx(copy.decision, lang)}</b><span>{tx(scenario.executiveBet, lang)}</span><span>{tx(scenario.sponsor, lang)}</span><i className="done">{tx(copy.agreed, lang)}</i></div><div className="register-row"><b>{tx(copy.nextAction, lang)}</b><span>{tx(scenario.approvalAsk, lang)}</span><span>{tx(copy.programLead, lang)}</span><i>{tx(copy.dueDay3, lang)}</i></div><div className="register-row"><b>{tx(copy.openRisk, lang)}</b><span>{tx(scenario.redTeam.challenge, lang)}</span><span>{tx(copy.riskOwner, lang)}</span><i className="risk">{tx(copy.open, lang)}</i></div></div></div>
        </section>}

        <section className="content-section executive-section">
          <div className="executive-command">
            <div className="executive-top"><div><span className="section-kicker">{tx(copy.executiveDecision, lang)}</span><small>AI VALUE TWIN · 48H</small></div><div className="brief-actions"><button onClick={copyExecutiveBrief}>{copied ? tx(copy.copied, lang) : tx(copy.copyBrief, lang)}</button><button className="primary" onClick={downloadDecisionPack}>{tx(copy.downloadPack, lang)} ↓</button></div></div>
            <div className="executive-bet"><span>{tx(copy.recommendedBet, lang)}</span><h3>{tx(scenario.executiveBet, lang)}</h3></div>
            <div className="decision-metrics"><div><strong>{decisionReadiness}%</strong><small>{tx(copy.readiness, lang)}</small></div><div><strong>30 {lang === "zh" ? "天" : "days"}</strong><small>{tx(copy.firstValue, lang)}</small></div><div><strong>$120K</strong><small>{tx(copy.proofCost, lang)}</small></div><div><strong>{tx(scenario.sponsor, lang)}</strong><small>{tx(copy.sponsorLabel, lang)}</small></div></div>
            <div className="executive-grid"><article><span>01 · {tx(copy.whyNowLabel, lang)}</span><p>{tx(scenario.whyNow, lang)}</p></article><article><span>02 · {tx(copy.approveLabel, lang)}</span><p>{tx(scenario.approvalAsk, lang)}</p></article><article className="kill-card"><span>03 · {tx(copy.killLabel, lang)}</span><p>{tx(scenario.killCriteria, lang)}</p></article></div>
          </div>
        </section>

        <section className="content-section council-section">
          <div className="section-title"><div><span>AI</span><h3>{tx(copy.councilTitle, lang)}</h3></div><p>{tx(copy.councilSub, lang)}</p></div>
          <div className="council-board">
            <div className="council-summary"><div><small>{tx(copy.councilConsensus, lang)}</small><strong>{tx(copy.fundGuardrails, lang)}</strong><span>{tx(copy.councilVote, lang)}</span></div><b>{decisionReadiness}%</b></div>
            <div className="council-members">{councilMembers.map((member, index) => <button key={member.role} className={selectedCouncilMember === index ? "active" : ""} onClick={() => setSelectedCouncilMember(index)}><span>{member.role}</span><small>{tx(member.lens, lang)}</small><b>{member.score}%</b></button>)}</div>
            <div className="council-deliberation"><div className="council-avatar">{councilMembers[selectedCouncilMember].role}</div><div><small>{tx(copy.deliberation, lang)} · {tx(councilMembers[selectedCouncilMember].lens, lang)}</small><div className="council-vote"><span>{tx(councilMembers[selectedCouncilMember].vote, lang)}</span><b>{councilMembers[selectedCouncilMember].score}%</b></div><p>{tx(councilMembers[selectedCouncilMember].argument, lang)}</p><aside><b>{tx(copy.evidenceDemand, lang)}</b><span>{tx(councilMembers[selectedCouncilMember].evidence, lang)}</span></aside></div></div>
          </div>
        </section>

        <section className="content-section twin-section">
          <div className="section-title"><div><span>AI</span><h3>{tx(copy.valueTwin, lang)}</h3></div><p>{tx(copy.valueTwinSub, lang)}</p></div>
          <div className="twin-workspace">
            <div className="twin-questions">{scenario.twin.map((item, index) => <button key={index} className={selectedTwinQuestion === index ? "active" : ""} onClick={() => setSelectedTwinQuestion(index)}><span>0{index + 1}</span>{tx(item.question, lang)}</button>)}</div>
            <div className="twin-response"><div className="twin-avatar">AI</div><div><small>{tx(copy.twinPrompt, lang)}</small><h4>{tx(scenario.twin[selectedTwinQuestion].question, lang)}</h4><span>{tx(copy.twinAnswer, lang)}</span><p>{tx(scenario.twin[selectedTwinQuestion].answer, lang)}</p></div></div>
            <div className="red-team"><span>{tx(copy.redTeamTitle, lang)}</span><h4>{tx(scenario.redTeam.challenge, lang)}</h4><small>{tx(copy.mitigation, lang)}</small><p>{tx(scenario.redTeam.response, lang)}</p></div>
          </div>
        </section>

        <section className="content-section"><div className="section-title"><div><span>01</span><h3>{tx(copy.signalBrief, lang)}</h3></div><p>{tx(copy.signalSub, lang)}</p></div><div className="signal-grid">{scenario.signals.map((signal, index) => <article className="signal-card" key={index}><span className="signal-index">0{index + 1}</span><h4>{tx(signal.title, lang)}</h4><p>{tx(signal.detail, lang)}</p><small><b>{tx(copy.evidence, lang)}</b>{tx(signal.source, lang)}</small></article>)}</div></section>
        <section className="content-section dark-section"><div className="section-title light"><div><span>02</span><h3>{tx(copy.valuePools, lang)}</h3></div><p>{tx(copy.valueSub, lang)}</p></div><div className="opportunity-list">{scenario.opportunities.map((item, index) => <article key={index}><span className="rank">{index + 1}</span><div><h4>{tx(item.title, lang)}</h4><p>{tx(item.detail, lang)}</p></div><strong>{item.value}</strong><small>{tx(item.confidence, lang)} {tx(copy.confidence, lang)}</small></article>)}</div></section>
        <section className="content-section roi-section">
          <div className="section-title"><div><span>03</span><h3>{tx(copy.valueCase, lang)}</h3></div><p>{tx(copy.valueCaseSub, lang)}</p></div>
          <div className="roi-grid">
            <div className="scenario-controls">
              <div className="assumption-form"><label>{tx(copy.revenue, lang)}<span>USD millions</span><input type="number" value={revenue} min="1" onChange={(e) => setRevenue(Number(e.target.value))}/></label><label>{tx(copy.leakage, lang)}<span>% of revenue</span><input type="number" value={leakage} min="0" step="0.1" onChange={(e) => setLeakage(Number(e.target.value))}/></label><label>{tx(copy.capture, lang)}<span>% of leakage</span><input type="number" value={capture} min="0" max="100" onChange={(e) => setCapture(Number(e.target.value))}/></label><label>{tx(copy.programCost, lang)}<span>USD millions</span><input type="number" value={cost} min="0.1" step="0.1" onChange={(e) => setCost(Number(e.target.value))}/></label></div>
              <div className="ai-sliders"><label><span>{tx(copy.adoption, lang)}</span><b>{adoption}%</b><input aria-label={tx(copy.adoption, lang)} type="range" min="20" max="100" value={adoption} onChange={(e) => setAdoption(Number(e.target.value))}/></label><label><span>{tx(copy.dataReadiness, lang)}</span><b>{dataReadiness}%</b><input aria-label={tx(copy.dataReadiness, lang)} type="range" min="20" max="100" value={dataReadiness} onChange={(e) => setDataReadiness(Number(e.target.value))}/></label></div>
            </div>
            <div className="roi-output"><span>{tx(copy.realizedValue, lang)}</span><strong>${annualValue.toFixed(1)}M</strong><div className="value-comparison"><span><b>${grossPotential.toFixed(1)}M</b><small>{tx(copy.grossPotential, lang)}</small></span><span><b>{roi}%</b><small>{tx(copy.illustrativeRoi, lang)}</small></span></div><p>{tx(copy.formula, lang)} · {tx(copy.adoption, lang)} × {tx(copy.dataReadiness, lang)}.</p></div>
          </div>
        </section>
        <section className="content-section" id="architecture"><div className="section-title"><div><span>04</span><h3>{tx(copy.governedAction, lang)}</h3></div><p>{tx(copy.architectureSub, lang)}</p></div><div className="architecture-flow"><div><span>{tx(copy.input, lang)}</span><b>{tx(copy.publicEvidence, lang)}</b><small>{tx(copy.syntheticData, lang)}</small></div><i>→</i><div className="accent-box"><span>{tx(copy.trust, lang)}</span><b>{tx(copy.evidenceGraph, lang)}</b><small>{tx(copy.evidenceGraphSub, lang)}</small></div><i>→</i><div><span>{tx(copy.intelligence, lang)}</span><b>{tx(copy.agentOrchestrator, lang)}</b><small>{tx(copy.orchestratorSub, lang)}</small></div><i>→</i><div><span>{tx(copy.outcome, lang)}</span><b>{tx(copy.pack, lang)}</b><small>{tx(copy.packSub, lang)}</small></div></div><div className="control-strip">{copy.controls.map((item, index) => <span key={index}><b>0{index + 1}</b>{tx(item, lang)}</span>)}</div></section>
        <section className="content-section learning-section">
          <div className="section-title"><div><span>05</span><h3>{tx(copy.learningTitle, lang)}</h3></div><p>{tx(copy.learningSub, lang)}</p></div>
          <div className="learning-layout"><div className="learning-loop">{[[copy.observe, copy.observeText], [copy.compare, copy.compareText], [copy.learn, copy.learnText], [copy.scale, copy.scaleText]].map((item, index) => <article key={index}><span>0{index + 1}</span><h4>{tx(item[0], lang)}</h4><p>{tx(item[1], lang)}</p>{index < 3 && <i>→</i>}</article>)}</div><div className="readiness-panel"><div className="readiness-score"><span>{tx(copy.scaleReadiness, lang)}</span><b>{scaleReadiness}%</b></div>{[[copy.dataFoundation, dataReadiness], [copy.decisionRights, decisionReadiness], [copy.humanAdoption, adoption]].map((item, index) => <div className="readiness-bar" key={index}><span>{tx(item[0] as Localized, lang)}</span><b>{item[1] as number}%</b><i><em style={{ width: `${item[1]}%` }}/></i></div>)}<div className="copilot-ready"><span>✓</span>{tx(copy.copilotReady, lang)}</div></div></div>
        </section>
        <section className="content-section roadmap-section"><div className="section-title"><div><span>06</span><h3>{tx(copy.path90, lang)}</h3></div><p>{tx(copy.pathSub, lang)}</p></div><div className="roadmap-grid">{scenario.roadmap.map((item, index) => <article key={index}><span>{tx(item.phase, lang)}</span><h4>{tx(item.title, lang)}</h4><p>{tx(item.detail, lang)}</p></article>)}</div></section>
        <section className="closing-banner"><div><span>{tx(copy.theme, lang)}</span><h2>{tx(copy.closing, lang)}</h2></div><button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>{tx(copy.another, lang)}</button></section>
      </>}</div>
      <footer><div><strong>Reinvent-to-Win 48H</strong><span>{tx(copy.footer, lang)}</span></div><p>{tx(copy.disclaimer, lang)}</p></footer>
    </main>
  );
}
