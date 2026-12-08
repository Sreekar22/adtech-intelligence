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
  Table,
  Text,
} from "cursor/canvas";

export default function Architecture() {
  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 1000 }}>
      <Stack gap={6}>
        <H1>How it is built, in plain words</H1>
        <Text tone="secondary">
          Free tools only. Everything runs on our own computer. No paid AI.
        </Text>
      </Stack>

      <Stack gap={10}>
        <H2>How a video is studied: five steps</H2>
        <Table
          headers={["Step", "What it is", "What happens"]}
          rows={[
            ["1. The file", "Title, description, tags", "Saved untouched"],
            ["2. Small clues", "Spoken sentences, scene cuts, pauses", "Clean up, hide personal data; pauses mark ad-break spots"],
            ["3. Segments", "15-45 second pieces", "Topic, mood, keywords, quick safety check"],
            ["4. Chapters", "2-6 minute groups", "A topic and risk level for each chapter"],
            ["5. Full profile", "The whole video", "Worst risk anywhere, title vs speech check, ad-slot map"],
          ]}
        />
        <Text tone="tertiary" size="small">
          Changing a brand's rules does not re-study the video. Only the brand score is recalculated, instantly.
        </Text>
      </Stack>

      <Divider />

      <Grid columns={3} gap={16} align="start">
        <Card>
          <CardHeader>Safety and brand fit</CardHeader>
          <CardBody>
            <Stack gap={8}>
              <Text size="small">11 risk areas, 5 levels from none to never allowed.</Text>
              <Text size="small">Every flag needs a word-for-word quote as proof.</Text>
              <Text size="small">A video not yet checked is never treated as safe.</Text>
              <Text size="small">Score 75 or more is Suitable, otherwise Review.</Text>
            </Stack>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>Matching and picking</CardHeader>
          <CardBody>
            <Stack gap={8}>
              <Text size="small">Final score = brand fit x topic fit x expected results.</Text>
              <Text size="small">A cap per channel keeps the budget spread out.</Text>
              <Text size="small">Some budget is kept for trying new things.</Text>
              <Text size="small">Every pick comes with reasons.</Text>
            </Stack>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>Assistant and numbers</CardHeader>
          <CardBody>
            <Stack gap={8}>
              <Text size="small">Answers only from approved data.</Text>
              <Text size="small">A checker confirms every number it quotes.</Text>
              <Text size="small">A person approves any change.</Text>
              <Text size="small">Practice data is always labelled simulated.</Text>
            </Stack>
          </CardBody>
        </Card>
      </Grid>

      <Grid columns={2} gap={20} align="start">
        <Stack gap={10}>
          <H2>Computer strength: pick one setting</H2>
          <Table
            headers={["Setting", "Computer", "What is on"]}
            rows={[
              ["lightweight-cpu", "Laptop, 16 GB", "Small AI model, text only"],
              ["standard-gpu", "Graphics card 8-16 GB", "Better model, optional speech-to-text"],
              ["deep-multimodal-gpu", "Graphics card 24 GB+", "Biggest model plus pictures and sound"],
            ]}
          />
        </Stack>
        <Stack gap={10}>
          <H2>Safety of the system</H2>
          <Row gap={8} wrap>
            <Pill tone="success">No tracking of viewers</Pill>
            <Pill tone="success">Personal data hidden early</Pill>
            <Pill tone="success">Tricks in video text blocked</Pill>
            <Pill tone="success">Assistant is read-only</Pill>
            <Pill tone="success">Licences checked</Pill>
          </Row>
          <Callout tone="info" title="Growing later">
            Every outside tool is a plug, so we can swap it, add bigger servers for millions of videos, or switch from the simulator to real ad data.
          </Callout>
        </Stack>
      </Grid>
    </Stack>
  );
}
