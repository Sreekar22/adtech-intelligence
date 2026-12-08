import {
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
} from "cursor/canvas";

const STEPS = [
  { n: "1", title: "Bring videos in", text: "Load titles, descriptions and transcripts." },
  { n: "2", title: "Understand them", text: "Topic, mood, language, viewpoint." },
  { n: "3", title: "Check safety", text: "11 risk areas, with the exact quote as proof." },
  { n: "4", title: "Score for one brand", text: "Each brand sets its own rules." },
  { n: "5", title: "Match to campaigns", text: "Find videos that fit the ad." },
  { n: "6", title: "Pick and learn", text: "Rank, spend the budget, improve from results." },
  { n: "7", title: "Show and explain", text: "Dashboard and an AI assistant." },
];

export default function Blueprint() {
  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 1000 }}>
      <Stack gap={6}>
        <H1>AI Ad Platform: the plan in plain words</H1>
        <Text tone="secondary">
          A demo that understands videos, keeps brands safe, picks the best videos for an ad, and learns from results. Free tools only, running on our own computer.
        </Text>
      </Stack>

      <Grid columns={4} gap={16}>
        <Stat value="8 weeks" label="Planned time" />
        <Stat value="11" label="Risk areas checked" />
        <Stat value="42" label="Things a video can tell us" />
        <Stat value="$0" label="Paid AI services" tone="success" />
      </Grid>

      <Divider />

      <Stack gap={10}>
        <H2>How it works, step by step</H2>
        <Grid columns={4} gap={12}>
          {STEPS.map((s) => (
            <Card key={s.n}>
              <CardHeader>{s.n}. {s.title}</CardHeader>
              <CardBody>
                <Text tone="secondary" size="small">{s.text}</Text>
              </CardBody>
            </Card>
          ))}
        </Grid>
      </Stack>

      <Grid columns={2} gap={20} align="start">
        <Stack gap={10}>
          <H2>Two words to know</H2>
          <Table
            headers={["Word", "Plain meaning"]}
            rows={[
              ["Brand safety", "Bad for every brand, so always blocked."],
              ["Brand suitability", "Fine in general, but each brand decides if it fits."],
            ]}
          />
          <Callout tone="info" title="Why not just block scary words?">
            Keyword blocking cannot tell a news report from a violent clip. It wrongly blocks lots of good videos. We read the meaning instead.
          </Callout>
        </Stack>
        <Stack gap={10}>
          <H2>Eight-week plan</H2>
          <Table
            headers={["Phase", "Weeks", "Goal"]}
            rows={[
              ["0. Foundation", "1", "Set up, one-command start"],
              ["1. Understand videos", "2-3", "Topic, mood, qualities"],
              ["2. Safety and brand fit", "4-5", "Scores with proof"],
              ["3. Matching and optimising", "5-6", "Beat random picks"],
              ["4. Dashboard", "6-7", "Key numbers and charts"],
              ["5. AI assistant", "7", "Ask questions in chat"],
              ["6. Polish and demo", "8", "Demo-ready"],
            ]}
          />
        </Stack>
      </Grid>

      <Stack gap={10}>
        <H2>What is in the first demo</H2>
        <Row gap={8} wrap>
          <Pill tone="success">Text: titles, tags, transcripts</Pill>
          <Pill tone="success">Free local AI</Pill>
          <Pill tone="success">Practice simulator</Pill>
          <Pill tone="neutral">Later: pictures and sound</Pill>
          <Pill tone="neutral">Later: real ad data</Pill>
          <Pill tone="neutral">Later: live bidding</Pill>
        </Row>
        <Text tone="secondary" size="small">
          The campaign numbers in the demo are simulated, and every screen says so.
        </Text>
      </Stack>
    </Stack>
  );
}
