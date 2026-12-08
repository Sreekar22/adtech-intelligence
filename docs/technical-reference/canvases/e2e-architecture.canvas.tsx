import {
  Callout,
  Card,
  CardBody,
  CardHeader,
  CollapsibleSection,
  computeDAGLayout,
  Divider,
  Grid,
  H1,
  H2,
  H3,
  Pill,
  Row,
  Stack,
  Stat,
  Table,
  Text,
  useHostTheme,
  useMemo,
  useState,
} from "cursor/canvas";

type Tab =
  | "Interactive system DAG"
  | "Granular video pipeline (L0-L4)"
  | "Capabilities & scoring math"
  | "Data model, APIs & principles";

const TABS: Tab[] = [
  "Interactive system DAG",
  "Granular video pipeline (L0-L4)",
  "Capabilities & scoring math",
  "Data model, APIs & principles",
];

interface ArchNode {
  id: string;
  label: string;
  layer: string;
  summary: string;
  portInterface: string;
  pocAdapter: string;
  scaleAdapter: string;
  tablesAndViews: string;
  firstPrinciple: string;
}

const ARCH_NODES: ArchNode[] = [
  {
    id: "react_ui",
    label: "React 6-Workspace SPA",
    layer: "Presentation",
    summary: "Control Hub, Granular Video Timeline Explorer, Brand DNA Studio, Campaign Workspace, Uplift Lab, and Dockable AI Copilot.",
    portInterface: "OpenAPI REST + EventSource SSE",
    pocAdapter: "React 18 + TypeScript + Vite + TanStack Query + Recharts",
    scaleAdapter: "CDN edge static hosting + SSO/RBAC shell",
    tablesAndViews: "Reads via /api/v1/* endpoints & SSE streams",
    firstPrinciple: "Every AI score must visually decompose into human-verifiable factors, timestamps, and explicit synthetic/live data badges.",
  },
  {
    id: "fastapi_gw",
    label: "FastAPI REST & SSE Gateway",
    layer: "API Layer",
    summary: "Stateless async HTTP/SSE boundary enforcing Pydantic v2 contracts, request validation, and live pipeline/copilot progress streaming.",
    portInterface: "ASGI / OpenAPI 3.1",
    pocAdapter: "FastAPI + Uvicorn (Docker api service)",
    scaleAdapter: "Horizontal stateless replicas behind Nginx / Envoy",
    tablesAndViews: "Stateless (delegates to Domain Services)",
    firstPrinciple: "Thin transport layer: zero business rules in HTTP routers so CLI, Worker, UI, and Copilot share identical domain logic.",
  },
  {
    id: "ingest_enr",
    label: "L0-L4 Video Intelligence DAG",
    layer: "Supply Domain",
    summary: "Decomposes videos into L0 Assets -> L1 Atomic Cues -> L2 15-45s Micro-Segments -> L3 Chapters -> L4 Holistic Profile + Ad-Slot Map.",
    portInterface: "ASRPort, VisualAnalyzerPort, AudioCuePort, EmbedderPort, ZeroShotPort",
    pocAdapter: "Captions/faster-whisper + lingua-py + bge-m3 + GLiClass/DeBERTa + BERTopic",
    scaleAdapter: "Distributed GPU workers + PySceneDetect/RapidOCR/Vision adapters",
    tablesAndViews: "videos, video_assets, video_segments, video_chapters, video_profiles, iab_nodes, content_classifications",
    firstPrinciple: "Videos are temporal streams, not flat bags of words; idempotent content-addressed stages prevent redundant compute.",
  },
  {
    id: "safety_suit",
    label: "Safety Judge & Brand DNA",
    layer: "Governance & Suitability",
    summary: "Scores 11x4 IAB risk + treatment nuance + cross-field drift once per video, then projects Brand DNA suitability in <150ms.",
    portInterface: "SafetySignalPort, LLMJudgePort",
    pocAdapter: "Lexicon + detoxify-unbiased + GLiClass + LangGraph qwen3 Judge + Substring Verifier",
    scaleAdapter: "vLLM Judge batching + Redis suitability cache keyed by (brand_profile, video)",
    tablesAndViews: "segment_safety_signals, safety_assessments, video_ad_opportunities, brand_profiles, suitability_cache",
    firstPrinciple: "Decouple intrinsic O(V) video risk from relative O(1) brand tolerance projection; aggregate risk by worst-segment MAX, never mean.",
  },
  {
    id: "match_opt",
    label: "Hybrid Matcher & Bandit Optimizer",
    layer: "Demand & Decisioning",
    summary: "Retrieves candidates via pgvector HNSW + FTS RRF, applies 5-factor relevance, and ranks via MABWiser bandits + diversity/saturation caps.",
    portInterface: "CandidateRetrieverPort, BanditPolicyPort, AdExportPort",
    pocAdapter: "pgvector iterative HNSW + FTS RRF + MABWiser (TS, LinUCB, LinTS) + OpenRTB 2.6/VAST 4.3",
    scaleAdapter: "VowpalWabbit streaming bandits + <50ms pre-bid cache",
    tablesAndViews: "campaigns, recommendations, bandit_state",
    firstPrinciple: "Constrained multi-objective optimization (SuitabilityGate x Relevance x PerfFactor) with logged propensities for IPS/DR evaluation.",
  },
  {
    id: "sim_ana",
    label: "Telemetry Simulator & KPI Marts",
    layer: "Telemetry & CQRS Read",
    summary: "Generates seeded multi-baseline synthetic telemetry (or ingests ad logs), refreshes certified KPI marts, and detects z-score anomalies.",
    portInterface: "TelemetrySourcePort, MetricSemanticRegistry",
    pocAdapter: "Seeded Synthetic Simulator + Postgres mart_* views + scipy z-score detector",
    scaleAdapter: "Live VAST/OpenRTB Kafka consumer + partitioned time-series tables",
    tablesAndViews: "placement_events_daily, mart_campaign_kpis_daily, analytics_anomalies",
    firstPrinciple: "CQRS single semantic source of truth ensures UI charts and AI Copilot compute identical CTR, TrueCPM, and Spend Saved.",
  },
  {
    id: "ai_copilot",
    label: "LangGraph AdTech Copilot",
    layer: "Conversational Agent",
    summary: "Answers KPI, explainability, and optimization questions using certified tools, SQLGlot 3-layer AST guard, and numeric verification.",
    portInterface: "LLMPort, ReadonlyAnalyticsPort, CheckpointerPort",
    pocAdapter: "LangGraph + ChatOllama (qwen3) + SQLGlot AST Guard + langgraph-checkpoint-postgres",
    scaleAdapter: "vLLM tool-calling endpoint + multi-tenant RBAC policy filter",
    tablesAndViews: "Reads mart_* views via readonly_copilot DB role; invokes OptimizationService directly",
    firstPrinciple: "LLMs orchestrate and explain; deterministic SQL views and Python verifiers handle 100% of arithmetic and citations.",
  },
  {
    id: "pg_ollama",
    label: "PostgreSQL 16 (pgvector) + Ollama",
    layer: "Data & Local AI Runtime",
    summary: "Unified relational, HNSW vector, GIN full-text, SKIP LOCKED queue, and local open-weight model serving inside Docker Compose.",
    portInterface: "SQLAlchemy 2.0 Async / Ollama HTTP API",
    pocAdapter: "pgvector/pgvector:pg16 + ollama/ollama (qwen3, bge-m3)",
    scaleAdapter: "Managed Postgres w/ read replicas + vLLM / TGI inference pool",
    tablesAndViews: "All transactional tables, HNSW indexes, SKIP LOCKED jobs, model_manifests",
    firstPrinciple: "Eliminate distributed dual-write failure modes in POC while keeping clean adapter seams for horizontal scale-out.",
  },
];

const ARCH_EDGES = [
  { from: "react_ui", to: "fastapi_gw" },
  { from: "fastapi_gw", to: "ingest_enr" },
  { from: "fastapi_gw", to: "safety_suit" },
  { from: "fastapi_gw", to: "match_opt" },
  { from: "fastapi_gw", to: "sim_ana" },
  { from: "fastapi_gw", to: "ai_copilot" },
  { from: "ingest_enr", to: "safety_suit" },
  { from: "safety_suit", to: "match_opt" },
  { from: "sim_ana", to: "match_opt" },
  { from: "sim_ana", to: "ai_copilot" },
  { from: "match_opt", to: "ai_copilot" },
  { from: "ingest_enr", to: "pg_ollama" },
  { from: "safety_suit", to: "pg_ollama" },
  { from: "match_opt", to: "pg_ollama" },
  { from: "sim_ana", to: "pg_ollama" },
  { from: "ai_copilot", to: "pg_ollama" },
];

type HardwareProfile = "lightweight-cpu" | "standard-gpu" | "deep-multimodal-gpu";

interface GranularLevel {
  level: string;
  name: string;
  window: string;
  artifacts: string;
  whatRuns: Record<HardwareProfile, string>;
  whyItMatters: string;
}

const GRANULAR_LEVELS: GranularLevel[] = [
  {
    level: "L0",
    name: "Immutable Asset Envelope",
    window: "Whole video asset",
    artifacts: "videos, video_assets (content_sha256)",
    whatRuns: {
      "lightweight-cpu": "Metadata parser + SHA-256 content-addressed dedup + caption track manifest",
      "standard-gpu": "Metadata parser + SHA-256 dedup + caption & audio track manifest",
      "deep-multimodal-gpu": "Full metadata + caption + audio + video stream manifest & hash",
    },
    whyItMatters: "Preserves raw uploader input for audit and short-circuits unchanged assets so nothing is re-computed unnecessarily.",
  },
  {
    level: "L1",
    name: "Time-Aligned Atomic Modality Streams",
    window: "0.5s - 8s cues",
    artifacts: "video_atomic_cues (Lexical, Speech, Visual, Acoustic)",
    whatRuns: {
      "lightweight-cpu": "Presidio PII scrub + DeBERTa injection scan + lingua-py + manual/auto VTT captions + chapter markers",
      "standard-gpu": "All CPU cues + faster-whisper (INT8) word-timestamp ASR fallback when captions are missing",
      "deep-multimodal-gpu": "faster-whisper-large-v3-turbo + PySceneDetect shot cuts + pHash frame dedup + RapidOCR + NudeNet/vision tags + silence cues",
    },
    whyItMatters: "Captures spoken utterances, on-screen text (OCR), and pause/shot boundaries independently behind pluggable Ports.",
  },
  {
    level: "L2",
    name: "Boundary-Aware Contextual Micro-Segments",
    window: "15s - 45s (5s overlap)",
    artifacts: "video_segments + segment_safety_signals + HNSW vector(1024)",
    whatRuns: {
      "lightweight-cpu": "Sentence-aligned windowing + bge-m3 embedding + GLiClass-small 11-risk & emotion scan + lexicon rules",
      "standard-gpu": "Sentence/pause windowing + bge-m3 + detoxify-unbiased + GLiClass + MoritzLaurer DeBERTa-v3 NLI",
      "deep-multimodal-gpu": "Shot- & speech-aligned multimodal windowing + bge-m3 + full NLP/visual risk ensemble + mid-roll boundary safety",
    },
    whyItMatters: "Never cuts quotes mid-sentence; pinpoints exact toxic timestamps (e.g., 07:12-07:45) and grades safe vs. unsafe mid-roll ad breaks.",
  },
  {
    level: "L3",
    name: "Semantic Topic Chapters / Narrative Arcs",
    window: "2m - 6m contiguous arcs",
    artifacts: "video_chapters (chapter IAB node, emotion, risk ceiling)",
    whatRuns: {
      "lightweight-cpu": "Cosine-drop boundary merger over L2 embeddings + uploader chapter fusion",
      "standard-gpu": "Cosine-drop arc clustering + verbalized IAB 3.1 chapter tagging",
      "deep-multimodal-gpu": "Multimodal scene-arc clustering + chapter summary & creative-mood tagging",
    },
    whyItMatters: "Long-form podcasts and streams shift topics multiple times; chaptering lets a running brand match a 4-minute marathon chapter inside a 40-minute lifestyle podcast.",
  },
  {
    level: "L4",
    name: "Asymmetric Holistic Roll-Up & Drift Adjudication",
    window: "Global + Slot Map",
    artifacts: "video_profiles, safety_assessments, video_ad_opportunities",
    whatRuns: {
      "lightweight-cpu": "ContextIQ metadata sentence + worst-segment MAX risk + qwen3:4b LangGraph judge on contested (<10%) windows + quote substring check",
      "standard-gpu": "ContextIQ sentence + BLM-Guard title-vs-speech drift + qwen3:8b/14b LangGraph judge + substring check + BERTopic cluster ID",
      "deep-multimodal-gpu": "Full cross-modal drift (Title/Thumb vs. Speech/OCR) + qwen3:32b LangGraph judge + granular VMAP mid-roll slot map",
    },
    whyItMatters: "Topics pool by salience, whereas Brand Safety propagates by MAX severity so 30s of Floor hate speech is never diluted by 19m of benign talk.",
  },
];

function SystemDagTab() {
  const theme = useHostTheme();
  const [selectedId, setSelectedId] = useState<string>("ingest_enr");

  const nodeWidth = 205;
  const nodeHeight = 50;

  const layout = useMemo(
    () =>
      computeDAGLayout({
        nodes: ARCH_NODES.map((n) => ({ id: n.id })),
        edges: ARCH_EDGES,
        direction: "vertical",
        nodeWidth,
        nodeHeight,
        rankGap: 52,
        nodeGap: 24,
        padding: 20,
      }),
    []
  );

  const selected = useMemo(
    () => ARCH_NODES.find((n) => n.id === selectedId) ?? ARCH_NODES[0],
    [selectedId]
  );

  const nodeMap = useMemo(() => {
    const m = new Map<string, ArchNode>();
    for (const n of ARCH_NODES) m.set(n.id, n);
    return m;
  }, []);

  return (
    <Stack gap={16}>
      <Text tone="secondary">
        Click any architectural component in the directed graph below to inspect its Hexagonal Port contracts, POC vs.
        scale-out adapters, PostgreSQL tables/views, and first-principles engineering rationale.
      </Text>

      <Grid columns="minmax(0, 1.35fr) minmax(300px, 1fr)" gap={16} align="start">
        <div
          style={{
            border: `1px solid ${theme.stroke.secondary}`,
            borderRadius: 8,
            background: theme.bg.elevated,
            overflowX: "auto",
            padding: 8,
          }}
        >
          <svg
            width={layout.width}
            height={layout.height}
            viewBox={`0 0 ${layout.width} ${layout.height}`}
            role="img"
            aria-label="End-to-end hexagonal system architecture directed acyclic graph"
            style={{ display: "block", margin: "0 auto" }}
          >
            <defs>
              <marker
                id="arch-arrow"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill={theme.stroke.primary} />
              </marker>
            </defs>

            {layout.edges.map((e) => {
              const active = e.from === selectedId || e.to === selectedId;
              const midY = (e.sourceY + e.targetY) / 2;
              const d = `M ${e.sourceX} ${e.sourceY} C ${e.sourceX} ${midY}, ${e.targetX} ${midY}, ${e.targetX} ${e.targetY}`;
              return (
                <path
                  key={`${e.from}-${e.to}`}
                  d={d}
                  fill="none"
                  stroke={active ? theme.accent.primary : theme.stroke.primary}
                  strokeWidth={active ? 2 : 1.2}
                  strokeOpacity={active ? 0.95 : 0.55}
                  markerEnd="url(#arch-arrow)"
                />
              );
            })}

            {layout.nodes.map((pos) => {
              const meta = nodeMap.get(pos.id);
              if (!meta) return null;
              const isSelected = pos.id === selectedId;
              return (
                <g
                  key={pos.id}
                  transform={`translate(${pos.x}, ${pos.y})`}
                  onClick={() => setSelectedId(pos.id)}
                  style={{ cursor: "pointer" }}
                >
                  <rect
                    width={nodeWidth}
                    height={nodeHeight}
                    rx={6}
                    fill={isSelected ? theme.accent.primary : theme.fill.secondary}
                    stroke={isSelected ? theme.accent.primary : theme.stroke.primary}
                    strokeWidth={isSelected ? 2 : 1}
                  />
                  <text
                    x={10}
                    y={19}
                    fill={isSelected ? theme.text.onAccent : theme.text.tertiary}
                    fontSize={10}
                    fontFamily="sans-serif"
                  >
                    {meta.layer}
                  </text>
                  <text
                    x={10}
                    y={36}
                    fill={isSelected ? theme.text.onAccent : theme.text.primary}
                    fontSize={12}
                    fontWeight={600}
                    fontFamily="sans-serif"
                  >
                    {meta.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <Card>
          <CardHeader trailing={<Pill size="sm" active>{selected.layer}</Pill>}>
            {selected.label}
          </CardHeader>
          <CardBody>
            <Stack gap={12}>
              <Text>{selected.summary}</Text>
              <Divider />
              <Stack gap={4}>
                <Text size="small" weight="semibold">First-principles invariant</Text>
                <Text size="small" tone="secondary">{selected.firstPrinciple}</Text>
              </Stack>
              <Stack gap={4}>
                <Text size="small" weight="semibold">Hexagonal Port interface(s)</Text>
                <Text size="small" tone="secondary">{`\`${selected.portInterface}\``}</Text>
              </Stack>
              <Stack gap={4}>
                <Text size="small" weight="semibold">Local open-source POC adapter</Text>
                <Text size="small" tone="secondary">{selected.pocAdapter}</Text>
              </Stack>
              <Stack gap={4}>
                <Text size="small" weight="semibold">Enterprise scale-out swap (zero domain rewrite)</Text>
                <Text size="small" tone="secondary">{selected.scaleAdapter}</Text>
              </Stack>
              <Stack gap={4}>
                <Text size="small" weight="semibold">Owned PostgreSQL tables & views</Text>
                <Text size="small" tone="secondary">{`\`${selected.tablesAndViews}\``}</Text>
              </Stack>
            </Stack>
          </CardBody>
        </Card>
      </Grid>
    </Stack>
  );
}

function GranularVideoTab() {
  const [profile, setProfile] = useState<HardwareProfile>("standard-gpu");

  return (
    <Stack gap={18}>
      <Row gap={12} align="center" justify="space-between" wrap>
        <Stack gap={4}>
          <H2>5-Level Temporal & Multimodal Video Decomposition (L0 to L4)</H2>
          <Text size="small" tone="secondary">
            Toggle `HARDWARE_PROFILE` to see how pluggable Ports adapt granularity from laptop CPU to deep multimodal GPU without changing database schemas or downstream services.
          </Text>
        </Stack>
        <Row gap={8}>
          {(["lightweight-cpu", "standard-gpu", "deep-multimodal-gpu"] as HardwareProfile[]).map((p) => (
            <Pill key={p} active={profile === p} onClick={() => setProfile(p)}>
              {p}
            </Pill>
          ))}
        </Row>
      </Row>

      <Table
        stickyHeader
        striped
        headers={[
          "Level",
          "Abstraction",
          "Temporal Resolution",
          `Active Extractors & Models (${profile})`,
          "Persisted Artifacts",
          "First-Principles Value",
        ]}
        rows={GRANULAR_LEVELS.map((g) => [
          g.level,
          g.name,
          g.window,
          g.whatRuns[profile],
          g.artifacts,
          g.whyItMatters,
        ])}
        rowTone={["neutral", "info", "info", "success", "warning"]}
      />

      <Callout tone="info" title="Why L2 + L4 Asymmetric Roll-Up + Funneling Solves Both Accuracy and Local Speed">
        Cheap deterministic rules, `bge-m3` embeddings, and single-pass `GLiClass` run across 100% of 15-45s micro-segments (`L2`), while the LangGraph `ChatOllama` judge runs only on contested, ambiguous, or cross-modal-drift windows (~5-10%). Topical relevance aggregates via salience-weighted pooling + ContextIQ Metadata Sentence, whereas Brand Safety propagates via worst-segment `MAX` severity plus ±30s mid-roll ad-break buffer masking.
      </Callout>
    </Stack>
  );
}

function CapabilitiesAndMathTab() {
  const [maxRisk, setMaxRisk] = useState<number>(1);
  const [brandTolerance, setBrandTolerance] = useState<number>(2);
  const [relevancePct, setRelevancePct] = useState<number>(84);
  const [perfFactorPct, setPerfFactorPct] = useState<number>(112);

  const calc = useMemo(() => {
    const blocked = maxRisk === 4 || maxRisk > brandTolerance;
    if (blocked) {
      return { suitability: 0, verdict: "Blocked", finalScore: 0 };
    }
    const util = maxRisk / Math.max(brandTolerance, 1);
    const suitability = Math.round(100 * (1 - 0.5 * (0.9 * util)));
    const verdict = suitability >= 75 ? "Suitable" : "Review";
    const gate = verdict === "Suitable" ? suitability / 100 : 0;
    const finalScore = Number((gate * (relevancePct / 100) * (perfFactorPct / 100)).toFixed(3));
    return { suitability, verdict, finalScore };
  }, [maxRisk, brandTolerance, relevancePct, perfFactorPct]);

  const riskLabels = ["0: None", "1: Low (Objective/News)", "2: Medium (Dramatized)", "3: High (Graphic)", "4: Floor (Illegal/Harm)"];
  const tolLabels = ["0: Zero Risk Only", "1: Up to Low", "2: Up to Medium", "3: Up to High"];

  return (
    <Stack gap={20}>
      <Stack gap={8}>
        <H2>All 7 Required Platform Capabilities — End-to-End Coverage</H2>
        <Table
          striped
          headers={["Capability", "Core Mechanism & Algorithms", "Key Differentiator in Our Architecture"]}
          rows={[
            [
              "1. Video Content Intelligence",
              "L0-L4 DAG: caption cascade / faster-whisper ASR, optional shot/OCR cues, 15-45s boundary segments, chaptering, ContextIQ metadata sentence",
              "Sub-minute timestamp precision, cross-modal title-vs-speech drift detection, and mid-roll ad-break safety map",
            ],
            [
              "2. AI-Based Classification",
              "lingua-py short-text ID + calibrated bge-m3 cosine retrieval + verbalized IAB 3.1 NLI/GLiClass rerank + 8 emotions + BERTopic clusters",
              "Separates IAB topic from format/genre vectors and buyer-intent framing ('comparing/reviewing')",
            ],
            [
              "3. Brand Safety & Suitability",
              "11 IAB Sensitive Categories x 4 risk tiers + Kids/COPPA rule + LangGraph qwen3 treatment-nuance judge + substring-verified quotes",
              "Instant O(1) Brand DNA slider projection + 'Suitable Inventory Rescued vs. Keyword Blocklist' metric",
            ],
            [
              "4. Contextual Targeting",
              "pgvector iterative HNSW + Postgres FTS merged via Reciprocal Rank Fusion (RRF) -> 5-factor inspectable relevance",
              "Exports clean CSV, OpenRTB 2.6 (explicit cattax=7/9, bcat, ECIDs), and VAST 4.3 / VMAP cues",
            ],
            [
              "5. Campaign Optimization",
              "MABWiser bandits per objective (Awareness: 1/TrueCPM TS; Consideration: CTR LinTS; Conversion: CVR/ROAS LinUCB) + channel/saturation caps",
              "Illuma-style pgvector neighbor expansion for winning clusters + logged propensities for IPS/DR off-policy eval",
            ],
            [
              "6. Analytics Dashboard",
              "CQRS certified Postgres KPI marts + Python scipy slope/z-score anomaly pre-digest + 6-workspace React SPA",
              "Surfaces executive TrueCPM, Brand Safety Rate, Unsafe Spend Saved, and transparent Simulated Data badges",
            ],
            [
              "7. AI Assistant (Copilot)",
              "Stateful LangGraph + certified KPI mart tools + 3-layer SQLGlot AST guard + OptimizationService tool + numeric verifier",
              "Zero hallucinated KPI math, streamed SSE reasoning trace, inline charts, and human-approved action cards",
            ],
          ]}
        />
      </Stack>

      <Divider />

      <Stack gap={12}>
        <H3>Interactive Decision Gate Simulator (Suitability Projection x Relevance x Bandit Performance)</H3>
        <Grid columns="minmax(0, 1.3fr) minmax(260px, 1fr)" gap={16} align="start">
          <Stack gap={12}>
            <Stack gap={6}>
              <Text size="small" weight="semibold">Worst-segment Video Risk Level (r_c)</Text>
              <Row gap={6} wrap>
                {riskLabels.map((lbl, idx) => (
                  <Pill key={lbl} size="sm" active={maxRisk === idx} onClick={() => setMaxRisk(idx)}>
                    {lbl}
                  </Pill>
                ))}
              </Row>
            </Stack>

            <Stack gap={6}>
              <Text size="small" weight="semibold">Brand DNA Max Tolerance (t_c — Floor is never selectable)</Text>
              <Row gap={6} wrap>
                {tolLabels.map((lbl, idx) => (
                  <Pill key={lbl} size="sm" active={brandTolerance === idx} onClick={() => setBrandTolerance(idx)}>
                    {lbl}
                  </Pill>
                ))}
              </Row>
            </Stack>

            <Row gap={12} wrap>
              <Stack gap={6}>
                <Text size="small" weight="semibold">Contextual Relevance</Text>
                <Row gap={6}>
                  {[55, 72, 84, 94].map((v) => (
                    <Pill key={v} size="sm" active={relevancePct === v} onClick={() => setRelevancePct(v)}>
                      {`${v}%`}
                    </Pill>
                  ))}
                </Row>
              </Stack>

              <Stack gap={6}>
                <Text size="small" weight="semibold">Bandit Performance Factor</Text>
                <Row gap={6}>
                  {[85, 100, 112, 128].map((v) => (
                    <Pill key={v} size="sm" active={perfFactorPct === v} onClick={() => setPerfFactorPct(v)}>
                      {`${(v / 100).toFixed(2)}x`}
                    </Pill>
                  ))}
                </Row>
              </Stack>
            </Row>
          </Stack>

          <Card>
            <CardHeader trailing={<Pill size="sm" active>{calc.verdict}</Pill>}>
              Computed Placement Decision
            </CardHeader>
            <CardBody>
              <Row gap={20} wrap>
                <Stat
                  value={`${calc.suitability}/100`}
                  label="Suitability Score"
                  tone={calc.verdict === "Suitable" ? "success" : calc.verdict === "Review" ? "warning" : "danger"}
                />
                <Stat
                  value={calc.finalScore}
                  label="Final Ranking Score"
                  tone={calc.finalScore > 0 ? "info" : "danger"}
                />
              </Row>
              <Divider style={{ margin: "12px 0" }} />
              <Text size="small" tone="secondary">
                {calc.verdict === "Blocked"
                  ? "Hard safety gate fired (r_c = Floor or r_c > brand tolerance). High CTR/relevance can never override a safety block."
                  : calc.verdict === "Review"
                  ? "Borderline suitability (<75): withheld from automatic bidding and routed to Human-in-the-Loop Review Queue."
                  : `Eligible placement: (${calc.suitability}/100) x ${(relevancePct / 100).toFixed(2)} x ${(perfFactorPct / 100).toFixed(2)} = ${calc.finalScore}.`}
              </Text>
            </CardBody>
          </Card>
        </Grid>
      </Stack>
    </Stack>
  );
}

function SchemaAndPrinciplesTab() {
  return (
    <Stack gap={16}>
      <H2>Core Engineering Guardrails, API Surface & Docker Containers</H2>

      <Table
        striped
        headers={["Docker Service", "Image", "Role in Architecture", "Horizontal Scale Path"]}
        rows={[
          ["db", "pgvector/pgvector:pg16", "Relational entities, HNSW vectors, GIN FTS, KPI marts, SKIP LOCKED queue, LangGraph state", "Partition daily events; read replicas"],
          ["ollama", "ollama/ollama:latest", "Serves local qwen3 (4b/8b/14b/32b) & bge-m3 embeddings with zero external network calls", "Swap LLMPort to vLLM cluster"],
          ["model-init", "One-shot bootstrap", "Idempotently pulls pinned Ollama digests & verifies local HF weights on first boot", "Bake into immutable artifact volume"],
          ["api", "python:3.12-slim", "Stateless FastAPI async server (/api/v1/* REST + OpenAPI + SSE streams)", "Scale stateless replicas"],
          ["worker", "python:3.12-slim", "Executes granular L0-L4 video DAG stages & batch simulations asynchronously", "docker compose up --scale worker=N"],
          ["web", "node:22 -> nginx:alpine", "Static build of React 18 TypeScript SPA", "Static CDN"],
        ]}
      />

      <CollapsibleSection title="6 Core Software Engineering Principles Enforced Across Codebase" defaultOpen>
        <Table
          headers={["Principle", "Where Enforced", "Concrete Benefit"]}
          rows={[
            ["Hexagonal Ports & Adapters", "backend/app/domain/ports/*", "Swap models, queues, ASR/OCR modalities, or live ad logs via config"],
            ["Idempotent Content-Addressed DAG", "pipeline_stage_runs (SHA-256 + stage)", "Crash-resilient resume; zero wasted re-embedding or LLM calls"],
            ["CQRS + Canonical Semantic Layer", "metrics.yaml + mart_* Postgres views", "Dashboard and AI Copilot never disagree on CTR, TrueCPM, or ROAS"],
            ["Deterministic Envelopes Around AI", "Substring quote check + SQLGlot 3-layer AST + Numeric check", "Eliminates fabricated quotes, rogue SQL joins, and hallucinated math"],
            ["Untrusted Input Isolation", "Presidio PII scrub + DeBERTa injection detector + XML tags", "Malicious video transcripts cannot hijack the safety LLM"],
            ["Measured Quality Harness", "make eval (IAB, 11x4 + idioms, ContextIQ Val, 45-Q Copilot)", "Every model or prompt change is regression-tested objectively"],
          ]}
        />
      </CollapsibleSection>

      <CollapsibleSection title="FastAPI REST & SSE Endpoint Map (/api/v1/*)" defaultOpen={false}>
        <Table
          headers={["Bounded Context", "Endpoints", "Key Contract Feature"]}
          rows={[
            ["Videos & Timeline", "POST /videos/ingest, GET /videos, GET /videos/{id}, GET /videos/{id}/timeline, GET /videos/{id}/events (SSE)", "Streams L0-L4 stage completion & returns ms-level segments/chapters/ad-slots"],
            ["Brand DNA & Safety", "POST /brand-profiles, PUT /brand-profiles/{id}, POST /brand-profiles/{id}/preview-impact, POST /overrides", "<150ms live suitability histogram + Keyword Over-Blocking Rescue delta"],
            ["Campaigns & Matching", "POST /campaigns, GET /campaigns/{id}/forecast, POST /campaigns/{id}/match, GET /campaigns/{id}/export", "Hybrid RRF search + OpenRTB 2.6 / VAST 4.3 / CSV export"],
            ["Optimization & Bandits", "POST /campaigns/{id}/optimize, GET /campaigns/{id}/bandit-diagnostics, POST /reallocate-preview", "Score waterfall, Exploration badge, posterior CIs, IPS/DR uplift"],
            ["Telemetry & Analytics", "POST /telemetry/simulate, GET /analytics/kpis, /timeseries, /breakdowns, /anomalies", "Seeded 3-baseline simulator + TrueCPM + z-score anomaly feed"],
            ["AI Copilot", "POST /assistant/chat (SSE), POST /assistant/actions/{id}/approve", "Node trace + inline chart spec + SQL audit drawer + human approval gate"],
          ]}
        />
      </CollapsibleSection>
    </Stack>
  );
}

export default function E2EArchitectureCanvas() {
  const [tab, setTab] = useState<Tab>("Interactive system DAG");

  return (
    <Stack gap={20} style={{ padding: 24, maxWidth: 1180 }}>
      <Stack gap={8}>
        <H1>End-to-End Platform Architecture (First-Principles & Hexagonal Design)</H1>
        <Text tone="secondary">
          Complete, adaptable architecture connecting granular L0–L4 video processing, IAB 3.1 classification, Brand DNA
          suitability, hybrid targeting, contextual bandits, certified KPI marts, and a grounded LangGraph Copilot.
        </Text>
        <Row gap={24} wrap>
          <Stat value="5 Levels" label="Granular video hierarchy (L0-L4)" tone="info" />
          <Stat value="7 Pillars" label="Core AdTech capabilities unified" tone="success" />
          <Stat value="6 Containers" label="100% local Docker Compose stack" />
          <Stat value="0 Paid APIs" label="Apache-2.0 / MIT / BSD / CC-BY core" tone="success" />
        </Row>
      </Stack>

      <Row gap={8} wrap>
        {TABS.map((t) => (
          <Pill key={t} active={t === tab} onClick={() => setTab(t)}>
            {t}
          </Pill>
        ))}
      </Row>

      {tab === "Interactive system DAG" && <SystemDagTab />}
      {tab === "Granular video pipeline (L0-L4)" && <GranularVideoTab />}
      {tab === "Capabilities & scoring math" && <CapabilitiesAndMathTab />}
      {tab === "Data model, APIs & principles" && <SchemaAndPrinciplesTab />}
    </Stack>
  );
}
