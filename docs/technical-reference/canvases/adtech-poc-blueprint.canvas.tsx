import {
  Callout,
  Card,
  CardBody,
  CardHeader,
  Code,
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
  computeDAGLayout,
  useHostTheme,
  useState,
} from "cursor/canvas";

type Tab = "Architecture" | "Models" | "Datasets" | "Plan" | "Risks and decisions";
const TABS: Tab[] = ["Architecture", "Models", "Datasets", "Plan", "Risks and decisions"];

const PIPELINE_NODES: { id: string; lines: string[]; core?: boolean }[] = [
  { id: "ingest", lines: ["Ingest", "title, desc, transcript"] },
  { id: "enrich", lines: ["Enrich", "language, chunks, bge-m3"] },
  { id: "iab", lines: ["IAB topics", "keywords, sentiment"] },
  { id: "safety", lines: ["Safety ensemble", "rules + zero-shot + guard + LLM"], core: true },
  { id: "match", lines: ["Contextual matcher", "semantic + IAB + keyword"] },
  { id: "suit", lines: ["Suitability gate", "brand tolerance x risk"], core: true },
  { id: "opt", lines: ["Bandit optimizer", "objective + constraints"] },
  { id: "rec", lines: ["Explained placements", "score breakdown + reasons"], core: true },
  { id: "dash", lines: ["Dashboard", "KPIs, suitability, trends"] },
  { id: "asst", lines: ["AI assistant", "LangGraph + Ollama tools"] },
];

const PIPELINE_EDGES = [
  { from: "ingest", to: "enrich" },
  { from: "enrich", to: "iab" },
  { from: "enrich", to: "safety" },
  { from: "iab", to: "match" },
  { from: "safety", to: "suit" },
  { from: "match", to: "suit" },
  { from: "suit", to: "opt" },
  { from: "opt", to: "rec" },
  { from: "rec", to: "dash" },
  { from: "rec", to: "asst" },
];

function PipelineDiagram() {
  const theme = useHostTheme();
  const nodeWidth = 168;
  const nodeHeight = 50;
  const layout = computeDAGLayout({
    nodes: PIPELINE_NODES.map((n) => ({ id: n.id })),
    edges: PIPELINE_EDGES,
    direction: "horizontal",
    nodeWidth,
    nodeHeight,
    rankGap: 44,
    nodeGap: 20,
    padding: 16,
  });
  const byId = new Map(PIPELINE_NODES.map((n) => [n.id, n]));

  return (
    <div style={{ overflowX: "auto" }}>
      <svg
        role="img"
        aria-label="Processing pipeline from video ingestion to explained placement recommendations, dashboard and assistant"
        width={layout.width}
        height={layout.height}
        viewBox={`0 0 ${layout.width} ${layout.height}`}
      >
        <defs>
          <marker id="pipeline-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 z" fill={theme.text.tertiary} />
          </marker>
        </defs>
        {layout.edges.map((e) => {
          const dx = Math.max(16, Math.abs(e.targetX - e.sourceX) / 2);
          return (
            <path
              key={`${e.from}-${e.to}`}
              d={`M ${e.sourceX} ${e.sourceY} C ${e.sourceX + dx} ${e.sourceY}, ${e.targetX - dx} ${e.targetY}, ${e.targetX} ${e.targetY}`}
              fill="none"
              stroke={theme.stroke.secondary}
              strokeWidth={1.25}
              markerEnd="url(#pipeline-arrow)"
            />
          );
        })}
        {layout.nodes.map((n) => {
          const meta = byId.get(n.id);
          if (!meta) return null;
          return (
            <g key={n.id}>
              <rect
                x={n.x}
                y={n.y}
                width={nodeWidth}
                height={nodeHeight}
                rx={6}
                fill={theme.fill.tertiary}
                stroke={meta.core ? theme.accent.primary : theme.stroke.secondary}
                strokeWidth={meta.core ? 1.5 : 1}
              />
              <text x={n.x + 10} y={n.y + 21} fontSize={12} fontWeight={600} fill={theme.text.primary}>
                {meta.lines[0]}
              </text>
              <text x={n.x + 10} y={n.y + 38} fontSize={10.5} fill={theme.text.secondary}>
                {meta.lines[1]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function ArchitectureTab() {
  return (
    <Stack gap={20}>
      <Stack gap={8}>
        <H2>Processing pipeline</H2>
        <Text tone="secondary">
          Cheap embedding and rule stages run on every video. The LLM judge runs only when safety signals disagree
          or sit near a threshold. Outlined stages are the explainability-critical ones.
        </Text>
        <PipelineDiagram />
      </Stack>

      <Divider />

      <Grid columns={2} gap={20} align="start">
        <Stack gap={8}>
          <H3>Runtime (Docker Compose)</H3>
          <Table
            headers={["Service", "Role"]}
            rows={[
              ["web", "React + TypeScript SPA"],
              ["api", "FastAPI: scoring, matching, optimizer, assistant"],
              ["worker", "Ingestion and enrichment jobs (Postgres queue)"],
              ["db", "PostgreSQL 16 + pgvector + full-text"],
              ["ollama", "LLM, bge-m3 embeddings, optional guard model"],
              ["model-init", "One-shot model pull for reproducible start"],
            ]}
          />
        </Stack>
        <Stack gap={8}>
          <H3>Scoring logic</H3>
          <Card>
            <CardHeader>Brand suitability</CardHeader>
            <CardBody>
              <Stack gap={8}>
                <Text>
                  Blocked (score 0) if any category is at Floor or above the brand tolerance. Otherwise{" "}
                  <Code>100 x (1 - 0.5 x max(w x conf x r / t))</Code>, so allowed content scores 50 to 100.
                </Text>
                <Text size="small" tone="secondary">
                  Max over categories, not a sum: the worst category drives suitability.
                </Text>
              </Stack>
            </CardBody>
          </Card>
          <Card>
            <CardHeader>Placement score</CardHeader>
            <CardBody>
              <Stack gap={8}>
                <Text>
                  <Code>relevance x suitability gate x performance factor</Code>
                </Text>
                <Text size="small" tone="secondary">
                  Relevance = 0.45 semantic + 0.25 IAB overlap + 0.15 keyword + 0.10 sentiment + 0.05 language.
                  Every recommendation returns its components and reasons.
                </Text>
              </Stack>
            </CardBody>
          </Card>
        </Stack>
      </Grid>

      <Divider />

      <Stack gap={8}>
        <H2>Assistant design</H2>
        <Text tone="secondary">
          The assistant calls vetted, parameterized analytics tools; the model only explains returned results. Every
          number in an answer is checked against tool output before it is shown.
        </Text>
        <Table
          headers={["Question type", "Route", "Source of truth"]}
          rows={[
            ["How is campaign X performing?", "Analytics tools", "Curated KPI queries"],
            ["Why was this video recommended?", "Explanation tool", "Stored score breakdown"],
            ["Where should I move budget?", "Optimization tool", "Same optimizer service the UI uses"],
            ["Anything else", "Optional read-only SQL on curated views", "Validated SELECT, allow-listed views"],
          ]}
        />
      </Stack>
    </Stack>
  );
}

function ModelsTab() {
  return (
    <Stack gap={20}>
      <Stack gap={8}>
        <H2>Model shortlist</H2>
        <Text tone="secondary">
          Prefer Apache-2.0 or MIT. Where only an open-weight license exists, the model sits behind an interface and
          is optional. The model tag is a config value, so one codebase runs on CPU or GPU.
        </Text>
        <Table
          headers={["Role", "Primary", "Alternative", "License", "Footprint"]}
          rows={[
            ["LLM, judge, assistant", "qwen3:8b / 14b / 32b", "llama3.3:70b, gpt-oss:20b", "Apache-2.0 (Qwen3)", "5.2 / 9.3 / 20 GB"],
            ["Embeddings", "bge-m3 (1024-d, 8k ctx, multilingual)", "qwen3-embedding:0.6b", "MIT (bge-m3)", "1.2 GB"],
            ["Zero-shot topics, English", "deberta-v3-large-zeroshot-v2.0", "GLiClass (ModernBERT)", "MIT / Apache-2.0", "870 MB"],
            ["Zero-shot topics, multilingual", "bge-m3-zeroshot-v2.0", "-", "MIT base", "1.14 GB"],
            ["Safety guard signal", "llama-guard3:1b", "shieldgemma:2b, granite3-guardian:2b", "Llama community (open-weight)", "1.6 GB"],
            ["Language ID", "lingua-py", "-", "Apache-2.0", "library"],
            ["Bandits", "MABWiser (Thompson, LinUCB, LinTS)", "Mab2Rec", "Apache-2.0", "library"],
          ]}
        />
      </Stack>

      <Callout tone="warning" title="Guard models are one signal, not ground truth">
        In a published comparison on CPU, llama-guard3:1b reached 85.1% accuracy, while shieldgemma:2b and
        granite3-guardian:2b reached about 77%. The three models agreed on only 59% of prompts. They are trained for
        LLM prompt safety, not IAB suitability, so we map their categories to the IAB 11 and use an LLM judge for
        the categories they do not cover.
      </Callout>

      <Stack gap={8}>
        <H2>Hardware tiers</H2>
        <Table
          headers={["Tier", "Hardware", "LLM", "Experience"]}
          rows={[
            ["A", "CPU only, 16 GB RAM", "qwen3:4b", "Works for a demo; slow batch enrichment"],
            ["B (planned)", "8-12 GB VRAM GPU", "qwen3:8b or 14b", "Comfortable POC"],
            ["C", "24 GB VRAM", "qwen3:32b", "Best answer quality; guard and embeddings run alongside"],
          ]}
        />
      </Stack>
    </Stack>
  );
}

function DatasetsTab() {
  return (
    <Stack gap={20}>
      <Callout tone="danger" title="No public dataset joins video content with ad performance">
        Public data is split into content without ad outcomes, ad performance without content, and moderation labels
        without ad context. The POC therefore uses a reproducible campaign simulator with hidden ground-truth
        affinity, labeled as synthetic in the UI. This also lets us measure whether the optimizer really learns.
      </Callout>

      <Stack gap={8}>
        <H2>Datasets by purpose</H2>
        <Table
          headers={["Purpose", "Dataset", "License", "Note"]}
          rows={[
            ["Video content", "Oxylabs YouTube Videos with Training Rights", "Check card", "100K sample with timed transcripts; use 5-10K"],
            ["Video content", "ScriptSmith SponsorBlock metadata 2024", "Check card", "154,536 videos; skewed to gaming and tech"],
            ["Taxonomy", "IAB Content Taxonomy 3.0 / 3.1", "CC BY 3.0", "3.1 is on the develop branch; pin a commit"],
            ["Safety calibration", "Jigsaw toxicity and unintended bias", "CC0", "English; measures identity-term false positives"],
            ["Safety calibration", "KoalaAI Text-Moderation-Multilingual", "Check card", "About 1.7M multilingual multi-label rows"],
            ["Safety evaluation", "ModerationBench", "CC BY-NC 4.0", "Evaluation only, non-commercial"],
            ["KPI calibration", "Global Ads Performance (Google, Meta, TikTok)", "CC0", "Synthetic; schema and ratios"],
            ["KPI calibration", "Shopping Mall Paid Search", "CC0", "Real, small; CTR and conversion ranges"],
            ["CTR prior (optional)", "Avazu via Zenodo", "CC BY 4.0", "Large; non-content features"],
            ["Avoid", "Criteo Click Logs", "CC BY-NC-SA 4.0", "Non-commercial share-alike"],
          ]}
          rowTone={[undefined, undefined, undefined, undefined, undefined, "warning", undefined, undefined, undefined, "danger"]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Gold sets we must create</H2>
        <Text tone="secondary">
          Toxicity labels are not suitability labels: a true-crime documentary can be low-toxicity yet Medium risk in
          the IAB framework. A hand-labeled set is the only way to report honest accuracy.
        </Text>
        <Table
          headers={["Gold set", "Size", "Method"]}
          rows={[
            ["IAB topic labels", "About 300 videos", "Two annotators on a 20% overlap to estimate agreement"],
            ["Per-category risk level", "About 200 videos", "IAB treatment definitions as the labeling guide"],
            ["Assistant golden questions", "About 40 questions", "Expected tool and expected numbers"],
          ]}
        />
      </Stack>
    </Stack>
  );
}

const GANTT = [
  { phase: "0. Foundations", start: 1, end: 1 },
  { phase: "1. Content intelligence", start: 2, end: 3 },
  { phase: "2. Safety and suitability", start: 4, end: 5 },
  { phase: "3. Matching, simulator, optimizer", start: 5, end: 6 },
  { phase: "4. Analytics dashboard", start: 6, end: 7 },
  { phase: "5. AI assistant", start: 7, end: 7 },
  { phase: "6. Hardening and demo", start: 8, end: 8 },
];

function PlanTab() {
  const theme = useHostTheme();
  const weeks = [1, 2, 3, 4, 5, 6, 7, 8];
  return (
    <Stack gap={20}>
      <Stack gap={8}>
        <H2>Timeline by week</H2>
        <Text tone="secondary">
          Planning estimate: 2 engineers, an 8-12 GB GPU. One engineer: about 12 weeks. CPU only: add about 1 week.
          Gold-set labeling runs in the background during weeks 1 to 4.
        </Text>
        <div
          role="img"
          aria-label="Gantt chart of seven implementation phases across eight weeks"
          style={{
            display: "grid",
            gridTemplateColumns: "230px repeat(8, minmax(0, 1fr))",
            rowGap: 6,
            alignItems: "center",
          }}
        >
          <div />
          {weeks.map((w) => (
            <div key={w} style={{ textAlign: "center" }}>
              <Text size="small" tone="tertiary">
                {`W${w}`}
              </Text>
            </div>
          ))}
          {GANTT.map((g) => (
            <div key={g.phase} style={{ display: "contents" }}>
              <Text size="small">{g.phase}</Text>
              <div
                style={{
                  gridColumn: `${g.start + 1} / ${g.end + 2}`,
                  background: theme.accent.primary,
                  height: 14,
                  borderRadius: 3,
                }}
              />
            </div>
          ))}
        </div>
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Exit criteria</H2>
        <Table
          headers={["Phase", "Done when"]}
          rows={[
            ["0. Foundations", "One command starts the stack; Ollama answers; IAB taxonomy loaded with embeddings"],
            ["1. Content intelligence", "IAB top-3 hit rate and macro-F1 measured on first gold videos; explorer shows evidence"],
            ["2. Safety and suitability", "Per-category recall and precision reported; Floor+High recall target met"],
            ["3. Matching and optimizer", "Beats random and category-only baselines in simulation; explanation for every item"],
            ["4. Dashboard", "All required KPIs with filters; synthetic badge shown; page under 2 s"],
            ["5. Assistant", "Golden-question thresholds met; answers show tools used"],
            ["6. Hardening", "Clean-machine setup under 30 minutes; evaluation report published"],
          ]}
        />
      </Stack>

      <Stack gap={8}>
        <H2>Initial quality targets</H2>
        <Text tone="secondary">Goals to confirm after the first baselines are measured, not claims.</Text>
        <Table
          headers={["Area", "Metric", "Target"]}
          rows={[
            ["IAB classification", "Top-3 hit rate on gold set", ">= 85%"],
            ["IAB classification", "Macro-F1, tiers 1-2", ">= 0.70"],
            ["Safety", "Recall on Floor + High", ">= 90%"],
            ["Safety", "Precision on Floor + High", ">= 70%"],
            ["Safety", "Evidence quote is a verified substring", "100%"],
            ["Recommendation", "Simulated CTR uplift vs random", ">= 20%"],
            ["Assistant", "Correct tool selected", ">= 90%"],
            ["Assistant", "Numbers present in tool output", ">= 98%"],
            ["API", "Dashboard p95 on seeded data", "< 500 ms"],
          ]}
          columnAlign={["left", "left", "right"]}
        />
      </Stack>
    </Stack>
  );
}

function RisksTab() {
  return (
    <Stack gap={20}>
      <Stack gap={8}>
        <H2>Top risks</H2>
        <Table
          headers={["Risk", "Impact", "Mitigation"]}
          rows={[
            ["No joined content and ad-performance data", "High", "Simulator with hidden ground truth; synthetic labels; schema ready for real logs"],
            ["Small LLM returns bad JSON or invented evidence", "High", "Schema-constrained output, one retry, substring check on quotes, LLM only on ambiguous cases"],
            ["Guard models disagree and do not map to IAB categories", "High", "Ensemble with mapping table; IAB-aware LLM judge; per-category measurement"],
            ["License exposure (Llama, CC BY-NC data, YouTube ToS)", "High", "License register; guard model optional; rights-cleared datasets only"],
            ["Prompt injection through transcripts", "High", "Transcripts as untrusted data; validated outputs; read-only DB role"],
            ["Assistant states wrong numbers", "High", "Tool-only data access; numeric faithfulness check; template fallback"],
            ["Suitability is subjective", "Medium", "Double-annotate 20%; report agreement; configurable tolerances"],
            ["LLM latency on limited hardware", "Medium", "Embedding-first pipeline; cache by content hash; smaller model tier"],
            ["Multilingual accuracy drops", "Medium", "Start English; measure per language before expanding"],
            ["Scope creep across seven capability areas", "Medium", "Phase gates; must / should / later list"],
          ]}
          rowTone={["danger", "danger", "danger", "danger", "danger", "danger", "warning", "warning", "warning", "warning"]}
        />
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Decisions needed from you</H2>
        <Text tone="secondary">Defaults are used if there is no answer.</Text>
        <Table
          headers={["Decision", "Default", "Why it matters"]}
          rows={[
            ["Hardware to run the POC", "8-12 GB GPU (Tier B)", "Sets model sizes and enrichment speed"],
            ["Content source", "Rights-cleared Hugging Face datasets", "YouTube scraping needs a legal review"],
            ["Languages in scope", "English first, then 1-2 more", "Multilingual accuracy needs separate measurement"],
            ["Team and calendar", "2 engineers, 8 weeks", "Drives the timeline"],
            ["Demo audience", "Business stakeholders", "Decides polish versus metrics emphasis"],
            ["Non-OSI open-weight models", "Allowed but optional", "Strict mode drops the guard signal"],
            ["Project name", "adtech-intelligence-poc", "Folder and repo naming"],
          ]}
        />
      </Stack>
    </Stack>
  );
}

export default function AdTechPocBlueprint() {
  const [tab, setTab] = useState<Tab>("Architecture");

  return (
    <Stack gap={20} style={{ padding: 24, maxWidth: 1100 }}>
      <Stack gap={8}>
        <H1>AdTech Intelligence POC: research and blueprint</H1>
        <Text tone="secondary">
          Open-source, local-only platform for video content intelligence, brand suitability, contextual placement
          and campaign optimization. Research and planning only; no implementation yet.
        </Text>
        <Row gap={24} wrap>
          <Stat value="8 weeks" label="Estimate, 2 engineers" />
          <Stat value="11 x 4" label="IAB safety categories x risk levels" />
          <Stat value="0" label="Paid APIs or commercial dependencies" />
        </Row>
      </Stack>

      <Row gap={8} wrap>
        {TABS.map((t) => (
          <Pill key={t} active={t === tab} onClick={() => setTab(t)}>
            {t}
          </Pill>
        ))}
      </Row>

      {tab === "Architecture" && <ArchitectureTab />}
      {tab === "Models" && <ModelsTab />}
      {tab === "Datasets" && <DatasetsTab />}
      {tab === "Plan" && <PlanTab />}
      {tab === "Risks and decisions" && <RisksTab />}
    </Stack>
  );
}
