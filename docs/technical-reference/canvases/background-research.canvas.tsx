import {
  BarChart,
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  H2,
  Pill,
  Row,
  Stack,
  Stat,
  Table,
  Text,
  useMemo,
  useState,
} from "cursor/canvas";

type Tab = "Use case and problems" | "Personas and applications" | "Feature catalog" | "POC boundary";
const TABS: Tab[] = ["Use case and problems", "Personas and applications", "Feature catalog", "POC boundary"];

type Horizon = "All" | "POC Core" | "POC Stretch" | "Post-POC";
const HORIZONS: Horizon[] = ["All", "POC Core", "POC Stretch", "Post-POC"];

type DomainCode = "All" | "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I";
const DOMAIN_LABELS: { code: DomainCode; label: string }[] = [
  { code: "All", label: "All domains" },
  { code: "A", label: "A. Ingestion" },
  { code: "B", label: "B. Content Intel" },
  { code: "C", label: "C. Safety & Suitability" },
  { code: "D", label: "D. Targeting" },
  { code: "E", label: "E. Optimization" },
  { code: "F", label: "F. Simulation" },
  { code: "G", label: "G. Dashboard" },
  { code: "H", label: "H. AI Assistant" },
  { code: "I", label: "I. Governance" },
];

interface FeatureItem {
  id: string;
  domainCode: Exclude<DomainCode, "All">;
  domain: string;
  name: string;
  solves: string;
  horizon: Exclude<Horizon, "All">;
}

const FEATURES: FeatureItem[] = [
  { id: "A1", domainCode: "A", domain: "Ingestion & Catalog", name: "Multi-source video ingestion", solves: "Ingests title, description, tags, channel stats, duration, and captions/transcripts via batch or API", horizon: "POC Core" },
  { id: "A2", domainCode: "A", domain: "Ingestion & Catalog", name: "Text normalization & deduplication", solves: "Cleans noise and hashes content to skip expensive re-processing of unchanged videos", horizon: "POC Core" },
  { id: "A3", domainCode: "A", domain: "Ingestion & Catalog", name: "Timestamped transcript chunking", solves: "Splits transcripts into time-windowed chunks so flags cite exact minutes/seconds", horizon: "POC Core" },
  { id: "A4", domainCode: "A", domain: "Ingestion & Catalog", name: "Local ASR fallback", solves: "Transcribes audio locally when videos lack captions", horizon: "POC Stretch" },
  { id: "A5", domainCode: "A", domain: "Ingestion & Catalog", name: "Catalog browser & lineage tracking", solves: "Tracks enrichment status, taxonomy version, and model version per video", horizon: "POC Core" },
  { id: "A6", domainCode: "A", domain: "Ingestion & Catalog", name: "Live YouTube / CTV MRSS / OpenRTB feeds", solves: "Automated live catalog synchronization with external publishers", horizon: "Post-POC" },

  { id: "B1", domainCode: "B", domain: "Content Intelligence", name: "Language detection", solves: "Identifies content language and confidence for routing and regional targeting", horizon: "POC Core" },
  { id: "B2", domainCode: "B", domain: "Content Intelligence", name: "Hierarchical IAB topic classification", solves: "Maps videos into standardized multi-tier taxonomy categories with confidence scores", horizon: "POC Core" },
  { id: "B3", domainCode: "B", domain: "Content Intelligence", name: "Sentiment & tone analysis", solves: "Captures polarity and editorial register so ads avoid jarring emotional adjacencies", horizon: "POC Core" },
  { id: "B4", domainCode: "B", domain: "Content Intelligence", name: "Keyword & entity extraction", solves: "Extracts salient themes, brands, and concepts with relevance weights", horizon: "POC Core" },
  { id: "B5", domainCode: "B", domain: "Content Intelligence", name: "Semantic embeddings", solves: "Generates video and chunk vectors for meaning-based matching beyond exact keywords", horizon: "POC Core" },
  { id: "B6", domainCode: "B", domain: "Content Intelligence", name: "Format & buyer-moment tagging", solves: "Labels content format (tutorial, review, news) and active viewer intent", horizon: "POC Stretch" },
  { id: "B7", domainCode: "B", domain: "Content Intelligence", name: "Multimodal visual & audio scene analysis", solves: "Detects visual risks, on-screen OCR, and logos missed by spoken transcripts", horizon: "Post-POC" },
  { id: "B8", domainCode: "B", domain: "Content Intelligence", name: "MFA / AI-slop quality filtering", solves: "Flags low-quality, spam, or purely synthetic inventory before ad spend", horizon: "Post-POC" },

  { id: "C1", domainCode: "C", domain: "Safety & Suitability", name: "11 x 4 IAB/GARM risk scoring", solves: "Scores 11 sensitive categories across Floor, High, Medium, Low, and Safe levels", horizon: "POC Core" },
  { id: "C2", domainCode: "C", domain: "Safety & Suitability", name: "Treatment & framing nuance detection", solves: "Separates factual journalism/education from graphic harm to curb over-blocking", horizon: "POC Core" },
  { id: "C3", domainCode: "C", domain: "Safety & Suitability", name: "Timestamped evidence citations", solves: "Attaches exact transcript quotes, timestamps, and detector signals to every flag", horizon: "POC Core" },
  { id: "C4", domainCode: "C", domain: "Safety & Suitability", name: "Brand Profile (Brand DNA) configurator", solves: "Lets brands customize tolerances, category weights, languages, and custom block/allow rules", horizon: "POC Core" },
  { id: "C5", domainCode: "C", domain: "Safety & Suitability", name: "Suitability score (0-100) & verdict gate", solves: "Computes Suitable, Review, or Blocked status driven by worst-case risk breaches", horizon: "POC Core" },
  { id: "C6", domainCode: "C", domain: "Safety & Suitability", name: "Reach-impact & over-blocking simulator", solves: "Previews how tightening rules impacts inventory reach vs. legacy keyword blocklists", horizon: "POC Stretch" },
  { id: "C7", domainCode: "C", domain: "Safety & Suitability", name: "Human-in-the-loop review queue", solves: "Lets safety leads review borderline cases and persist manual overrides with audit notes", horizon: "POC Stretch" },

  { id: "D1", domainCode: "D", domain: "Contextual Targeting", name: "Campaign brief & objective builder", solves: "Captures campaign brief, objective, budget, dates, target categories, tone, and brand profile", horizon: "POC Core" },
  { id: "D2", domainCode: "D", domain: "Contextual Targeting", name: "Hybrid contextual matching", solves: "Blends semantic similarity, taxonomy overlap, keywords, sentiment fit, and language", horizon: "POC Core" },
  { id: "D3", domainCode: "D", domain: "Contextual Targeting", name: "Pre-flight inventory & reach forecasting", solves: "Estimates eligible safe inventory and impression volume before launching a campaign", horizon: "POC Stretch" },
  { id: "D4", domainCode: "D", domain: "Contextual Targeting", name: "Inclusion / exclusion list export", solves: "Exports vetted video/channel lists and OpenRTB-aligned category block payloads", horizon: "POC Stretch" },
  { id: "D5", domainCode: "D", domain: "Contextual Targeting", name: "Creative-to-context fit scoring", solves: "Matches specific ad creative messaging against video sub-segments", horizon: "Post-POC" },

  { id: "E1", domainCode: "E", domain: "Campaign Optimization", name: "Objective-aware placement ranking", solves: "Ranks placements using Relevance x Suitability x Expected Performance per campaign goal", horizon: "POC Core" },
  { id: "E2", domainCode: "E", domain: "Campaign Optimization", name: "Adaptive contextual bandit learning", solves: "Learns from simulated/live outcomes while exploring new promising content themes", horizon: "POC Core" },
  { id: "E3", domainCode: "E", domain: "Campaign Optimization", name: "Budget, frequency & diversity constraints", solves: "Enforces suitability floor, daily budget caps, and max share per creator/channel", horizon: "POC Core" },
  { id: "E4", domainCode: "E", domain: "Campaign Optimization", name: "Budget reallocation recommendations", solves: "Recommends concrete spend shifts across topics/channels ranked by expected lift", horizon: "POC Core" },
  { id: "E5", domainCode: "E", domain: "Campaign Optimization", name: "Placement score decomposition", solves: "Breaks down every pick into semantic, IAB, keyword, suitability, and exploration factors", horizon: "POC Core" },
  { id: "E6", domainCode: "E", domain: "Campaign Optimization", name: "Sub-50 ms real-time RTB bidding", solves: "Live bid-stream pre-bid filtering, bid shading, and automated DSP write-back", horizon: "Post-POC" },

  { id: "F1", domainCode: "F", domain: "Simulation & Telemetry", name: "Reproducible campaign simulator", solves: "Generates realistic impressions, clicks, spend, and conversions with safety penalties", horizon: "POC Core" },
  { id: "F2", domainCode: "F", domain: "Simulation & Telemetry", name: "Synthetic data labeling", solves: "Marks all simulated telemetry clearly in DB and UI so demo metrics aren't mistaken for live data", horizon: "POC Core" },
  { id: "F3", domainCode: "F", domain: "Simulation & Telemetry", name: "Baseline uplift benchmarking", solves: "Compares AI optimization against random and legacy keyword/category-only baselines", horizon: "POC Core" },
  { id: "F4", domainCode: "F", domain: "Simulation & Telemetry", name: "Live DSP / VAST / GA4 log adapter", solves: "Swaps simulated logs for real ad-server and conversion telemetry with no schema change", horizon: "Post-POC" },

  { id: "G1", domainCode: "G", domain: "Analytics Dashboard", name: "Executive KPI overview", solves: "Displays impressions, clicks, CTR, engagement, spend, CPM, CPC, conversions, and suitability", horizon: "POC Core" },
  { id: "G2", domainCode: "G", domain: "Analytics Dashboard", name: "Dimension & time-series breakdowns", solves: "Tracks performance by IAB topic, sentiment, risk tier, channel, and suitability band", horizon: "POC Core" },
  { id: "G3", domainCode: "G", domain: "Analytics Dashboard", name: "Content explorer & safety inspector", solves: "Shows video taxonomy tags, sentiment, 11-category risk heatmap, and clickable timestamps", horizon: "POC Core" },
  { id: "G4", domainCode: "G", domain: "Analytics Dashboard", name: "Brand suitability workspace", solves: "Interactive tolerance editor with live Suitable / Review / Blocked inventory distribution", horizon: "POC Core" },
  { id: "G5", domainCode: "G", domain: "Analytics Dashboard", name: "Campaign & optimization workspace", solves: "Manages briefs, reviews ranked recommendations, runs simulations, and inspects budget advice", horizon: "POC Core" },
  { id: "G6", domainCode: "G", domain: "Analytics Dashboard", name: "Report & audit export", solves: "Exports CSV/JSON/PDF campaign summaries and compliance audit logs", horizon: "POC Stretch" },

  { id: "H1", domainCode: "H", domain: "AI Assistant", name: "Natural-language campaign KPI Q&A", solves: "Answers ad-hoc performance questions using vetted database analytics tools", horizon: "POC Core" },
  { id: "H2", domainCode: "H", domain: "AI Assistant", name: "Placement & safety explainability Q&A", solves: "Explains in plain English why a video was blocked, flagged, or top-ranked", horizon: "POC Core" },
  { id: "H3", domainCode: "H", domain: "AI Assistant", name: "Interactive optimization advice", solves: "Queries optimizer service to suggest safe budget and placement shifts in conversation", horizon: "POC Core" },
  { id: "H4", domainCode: "H", domain: "AI Assistant", name: "Tool-trace & number faithfulness check", solves: "Shows executed tools and ensures every reported figure comes directly from database output", horizon: "POC Core" },
  { id: "H5", domainCode: "H", domain: "AI Assistant", name: "Conversational brief-to-campaign drafting", solves: "Drafts target taxonomy, suitability rules, and previewed placements from a plain prompt", horizon: "POC Stretch" },
  { id: "H6", domainCode: "H", domain: "AI Assistant", name: "One-click approved campaign execution", solves: "Applies human-approved budget shifts or blocklist edits directly from chat", horizon: "Post-POC" },

  { id: "I1", domainCode: "I", domain: "Governance & Trust", name: "Model & taxonomy version lineage", solves: "Stores exact model and IAB taxonomy versions on every classification and score", horizon: "POC Core" },
  { id: "I2", domainCode: "I", domain: "Governance & Trust", name: "Measured quality evaluation harness", solves: "Benchmarks topic F1, Floor/High safety recall, quote grounding, and uplift on test sets", horizon: "POC Core" },
  { id: "I3", domainCode: "I", domain: "Governance & Trust", name: "Prompt-injection & DB access guardrails", solves: "Isolates untrusted transcript text from instructions and limits assistant to read-only access", horizon: "POC Core" },
  { id: "I4", domainCode: "I", domain: "Governance & Trust", name: "RBAC, multi-tenancy & clean rooms", solves: "Enterprise account isolation, permissions, and privacy-safe clean-room attribution", horizon: "Post-POC" },
];

function UseCaseProblemsTab() {
  return (
    <Stack gap={20}>
      <Stack gap={8}>
        <H2>What this platform does</H2>
        <Text tone="secondary">
          Digital video advertising traditionally relied on user-identity tracking (cookies, device IDs) and blunt
          keyword blocklists. This platform replaces both with explainable content-context intelligence tied directly
          to campaign performance optimization.
        </Text>
        <Table
          headers={["Step", "Question answered", "Core capability"]}
          rows={[
            ["1. Understand", "What is this video really about?", "Content intelligence: topics, tone, sentiment, keywords, language, embeddings"],
            ["2. Govern", "Is it safe and right for this specific brand?", "IAB/GARM 11x4 risk detection + configurable brand suitability tolerances + evidence quotes"],
            ["3. Match", "Which campaigns belong beside this video?", "Hybrid contextual targeting: brief semantics + taxonomy + tone + buyer-moment fit"],
            ["4. Optimize", "Where will ad spend drive the best outcome?", "Objective-driven ranking, bandit learning, and budget/channel constraints"],
            ["5. Explain & Act", "What happened, why, and what next?", "KPI & suitability analytics dashboard + grounded conversational AI copilot"],
          ]}
        />
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Why now: verified industry pain points</H2>
        <Text tone="secondary">
          Metric: Share of inventory or spend lost/affected by blunt keyword blocking, unmeasurable CTV supply, and
          programmatic waste (%). Unit: percentage of tested URLs, stories, impressions, or programmatic spend.
        </Text>
        <BarChart
          horizontal
          height={250}
          valueSuffix="%"
          yMax={100}
          categories={[
            "Non-quality programmatic spend waste (ANA Q3 2026)",
            "News stories hitting keyword blocks (Australia, 2026)",
            "Brand-safe Reuters news blocked by keywords (IAS)",
            "Low-sensitivity news falsely blocked (Australia, 2026)",
            "YouTube inventory unsuitable for brands (Pixability)",
            "Unmeasurable CTV programmatic spend (ANA Q3 2026)",
            "Lifestyle impressions lost to keywords (IAS/Reuters)",
          ]}
          series={[
            {
              name: "Observed share (%)",
              data: [56.9, 57.0, 54.0, 38.0, 30.0, 24.0, 13.5],
              tone: "warning",
            },
          ]}
        />
        <Text size="small" tone="tertiary">
          Sources: ANA Q3 2026 Programmatic Transparency Benchmark ($431K quality per $1M spend = 56.9% non-quality loss;
          24.0% CTV unmeasurable); ThinkNewsBrands Sept 2026; IAS/Reuters keyword-blocking study; Pixability brand
          suitability benchmark. Note: each bar reflects that study's specific sample and definition.
        </Text>
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Brand safety vs. brand suitability</H2>
        <Grid columns={2} gap={16} align="stretch">
          <Card>
            <CardHeader>Brand safety (non-negotiable floor)</CardHeader>
            <CardBody>
              <Stack gap={8}>
                <Text>
                  Protects brands from universally harmful, illegal, or toxic content regardless of campaign strategy.
                </Text>
                <Text size="small" tone="secondary">
                  Examples: terrorism incitement, CSAM, explicit sexual content, hate speech, illegal drug or weapons
                  sales, piracy/malware. Treated as a hard block across all advertisers.
                </Text>
              </Stack>
            </CardBody>
          </Card>
          <Card>
            <CardHeader>Brand suitability (configurable spectrum)</CardHeader>
            <CardBody>
              <Stack gap={8}>
                <Text>
                  Evaluates whether otherwise safe content matches a specific brand's values, tone, and audience.
                </Text>
                <Text size="small" tone="secondary">
                  Examples: factual war/economic journalism (Low risk), true crime or gaming with mild profanity (Medium
                  risk), graphic commentary (High risk). One brand blocks; another welcomes with high attention.
                </Text>
              </Stack>
            </CardBody>
          </Card>
        </Grid>
      </Stack>
    </Stack>
  );
}

function PersonasApplicationsTab() {
  return (
    <Stack gap={20}>
      <Stack gap={8}>
        <H2>Target users and problems solved for each</H2>
        <Table
          headers={["Persona", "Primary goal", "Current pain", "Platform value"]}
          rows={[
            [
              "Brand Safety Lead",
              "Protect reputation without sacrificing reach",
              "Blunt blocklists exclude good news/creators; manual audits don't scale",
              "Customizable Brand DNA profiles, treatment nuance, timestamped quotes",
            ],
            [
              "Media Planner / Buyer",
              "Maximize Reach, CTR, or ROAS within brief rules",
              "Slow manual planning across siloed spreadsheets and DSP screens",
              "Brief-to-placement matching, objective optimization, conversational copilot",
            ],
            [
              "Publisher / Creator Network",
              "Grow yield and prevent unfair demonetization",
              "Quality journalism & diverse creators flagged by isolated words",
              "IAB 3.1 semantic tagging + suitability metadata proving safe context",
            ],
            [
              "AdOps & Analytics Team",
              "Diagnose performance drops and verify compliance",
              "Slow root-cause triage; hard to link suitability with ROI",
              "Unified KPI + suitability dashboards and traceable optimization advice",
            ],
          ]}
        />
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Real-world industry applications</H2>
        <Table
          headers={["Application", "How it works in practice", "Primary beneficiary"]}
          rows={[
            [
              "Pre-campaign contextual curation",
              "Scan video catalogs from a brief to build high-relevance, brand-suitable placement lists before any spend",
              "Media agencies, brands",
            ],
            [
              "Nuance-aware news & creator monetization",
              "Separate objective journalism and educational content from graphic/harmful framing to unlock high-attention reach",
              "News publishers, creators, brands",
            ],
            [
              "Privacy-first intent targeting",
              "Reach active buyers during high-intent moments (product reviews, tutorials, workouts) with zero cookie tracking",
              "Performance advertisers",
            ],
            [
              "Creative-to-tone alignment",
              "Place upbeat brand creatives beside positive/celebratory content and avoid somber breaking-news adjacency",
              "Brand marketers",
            ],
            [
              "Objective-driven budget optimization",
              "Continuously shift spend toward content clusters that deliver lowest CPM (Awareness), highest CTR, or best ROAS",
              "Performance buyers",
            ],
            [
              "Post-campaign compliance audit",
              "Provide legal/PR teams with timestamped transcript evidence and suitability scores across every placement",
              "Brand safety & legal teams",
            ],
            [
              "CTV / OTT catalog enrichment",
              "Normalize inconsistent free-text streaming genres into IAB Content Taxonomy 3.1 for transparent programmatic buying",
              "Streaming platforms, SSPs",
            ],
            [
              "Conversational campaign copilot",
              "Ask plain-English diagnostic and 'what-if' budget questions backed by verified database queries",
              "All media & marketing users",
            ],
          ]}
        />
      </Stack>
    </Stack>
  );
}

function FeatureCatalogTab() {
  const [horizon, setHorizon] = useState<Horizon>("All");
  const [domain, setDomain] = useState<DomainCode>("All");

  const counts = useMemo(() => {
    const core = FEATURES.filter((f) => f.horizon === "POC Core").length;
    const stretch = FEATURES.filter((f) => f.horizon === "POC Stretch").length;
    const post = FEATURES.filter((f) => f.horizon === "Post-POC").length;
    return { total: FEATURES.length, core, stretch, post };
  }, []);

  const filtered = useMemo(() => {
    return FEATURES.filter((f) => {
      if (horizon !== "All" && f.horizon !== horizon) return false;
      if (domain !== "All" && f.domainCode !== domain) return false;
      return true;
    });
  }, [horizon, domain]);

  const rowTones = filtered.map((f) => {
    if (f.horizon === "POC Core") return "success" as const;
    if (f.horizon === "POC Stretch") return "info" as const;
    return "neutral" as const;
  });

  return (
    <Stack gap={16}>
      <Row gap={24} wrap>
        <Stat value={counts.total} label="Total designed features" />
        <Stat value={counts.core} label="POC Core (must-have)" tone="success" />
        <Stat value={counts.stretch} label="POC Stretch (should-have)" tone="info" />
        <Stat value={counts.post} label="Post-POC / enterprise" />
      </Row>

      <Stack gap={8}>
        <Text size="small" tone="secondary">
          Filter by build horizon
        </Text>
        <Row gap={8} wrap>
          {HORIZONS.map((h) => (
            <Pill key={h} active={h === horizon} onClick={() => setHorizon(h)}>
              {h}
            </Pill>
          ))}
        </Row>
      </Stack>

      <Stack gap={8}>
        <Text size="small" tone="secondary">
          Filter by functional domain
        </Text>
        <Row gap={8} wrap>
          {DOMAIN_LABELS.map((d) => (
            <Pill key={d.code} size="sm" active={d.code === domain} onClick={() => setDomain(d.code)}>
              {d.label}
            </Pill>
          ))}
        </Row>
      </Stack>

      <Text size="small" tone="tertiary">
        {`Showing ${filtered.length} of ${FEATURES.length} features (green dot = POC Core, blue dot = POC Stretch, neutral = Post-POC)`}
      </Text>

      <Table
        stickyHeader
        striped
        headers={["ID", "Domain", "Feature", "What it solves / delivers", "Horizon"]}
        rows={filtered.map((f) => [f.id, f.domain, f.name, f.solves, f.horizon])}
        rowTone={rowTones}
        emptyMessage="No features match the selected filters."
      />
    </Stack>
  );
}

function BoundaryTab() {
  return (
    <Stack gap={20}>
      <Callout tone="info" title="Smart POC wedge: prove the decision intelligence before live ad-exchange plumbing">
        Analyzing metadata + spoken transcripts with local open-source NLP/LLMs plus a reproducible campaign simulator
        demonstrates 100% of the classification, brand suitability nuance, contextual matching, optimization, and
        copilot value—without paid APIs, DSP seats, or raw video-decoding GPU clusters.
      </Callout>

      <Stack gap={8}>
        <H2>POC scope vs. enterprise extensions</H2>
        <Table
          headers={["Dimension", "In-scope for POC", "Deferred post-POC", "Rationale"]}
          rows={[
            [
              "Content modalities",
              "Title, description, tags, channel metadata, spoken transcripts",
              "Frame-level computer vision, on-screen OCR, audio waveform analysis",
              "Text + transcripts capture most topical and risk signals within single-GPU/CPU local limits",
            ],
            [
              "AI stack",
              "100% local open-source (Ollama LLMs, HF classifiers/embeddings, LangGraph, MABWiser)",
              "Paid LLM APIs, commercial verification APIs",
              "Zero API cost, full data privacy, strict compliance with POC constraints",
            ],
            [
              "Performance data",
              "Reproducible Campaign Simulator calibrated to public ad KPI ratios",
              "Live YouTube/Google/Meta/DSP API ingestion and real clickstreams",
              "No public dataset pairs video text with ad clicks; simulator enables rigorous uplift tests",
            ],
            [
              "Execution mode",
              "Batch ingestion + pre-campaign planning + interactive analytics API/UI",
              "Sub-50 ms OpenRTB live pre-bid auction bidder",
              "Validates intelligence accuracy and UX before engineering real-time exchange SLAs",
            ],
          ]}
        />
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>What technical research follows next</H2>
        <Text tone="secondary">
          Once we align on this domain framing and confirm which POC Core vs. Stretch features belong in v1, the
          technical research locks down:
        </Text>
        <Table
          headers={["Step", "Technical research focus", "Key decision output"]}
          rows={[
            ["1", "Open-source repositories & industry taxonomies", "Which exact libraries, IAB TSV schemas, and bandit frameworks to adopt"],
            ["2", "Local AI/ML model & orchestration benchmarking", "Which Ollama LLMs, embeddings, zero-shot classifiers, and LangGraph flows fit local hardware"],
            ["3", "Public datasets & gold-set evaluation plan", "Which rights-cleared video, moderation, and KPI datasets anchor training and accuracy tests"],
            ["4", "Technical architecture & phased delivery plan", "Docker services, PostgreSQL/pgvector schema, API contract, and realistic build timeline"],
          ]}
        />
      </Stack>
    </Stack>
  );
}

export default function BackgroundResearchCanvas() {
  const [tab, setTab] = useState<Tab>("Use case and problems");
  const pocCoreCount = useMemo(() => FEATURES.filter((f) => f.horizon === "POC Core").length, []);

  return (
    <Stack gap={20} style={{ padding: 24, maxWidth: 1120 }}>
      <Stack gap={8}>
        <H1>Background Research: AI-Powered AdTech Intelligence &amp; Campaign Optimization</H1>
        <Text tone="secondary">
          Domain definition, industry problems solved, real-world applications, and complete product feature map before
          locking down technical design.
        </Text>
        <Row gap={24} wrap>
          <Stat value="9" label="Functional product domains" />
          <Stat value={pocCoreCount} label="POC Core features" tone="success" />
          <Stat value="54%" label="Suitable news blocked by keywords (IAS/Reuters)" tone="warning" />
          <Stat value="$431K / $1M" label="Quality programmatic reach (ANA Q3 2026)" tone="danger" />
        </Row>
      </Stack>

      <Row gap={8} wrap>
        {TABS.map((t) => (
          <Pill key={t} active={t === tab} onClick={() => setTab(t)}>
            {t}
          </Pill>
        ))}
      </Row>

      {tab === "Use case and problems" && <UseCaseProblemsTab />}
      {tab === "Personas and applications" && <PersonasApplicationsTab />}
      {tab === "Feature catalog" && <FeatureCatalogTab />}
      {tab === "POC boundary" && <BoundaryTab />}
    </Stack>
  );
}
