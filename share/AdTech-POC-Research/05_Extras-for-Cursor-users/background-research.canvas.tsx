import {
  Callout,
  Divider,
  Grid,
  H1,
  H2,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

export default function BackgroundResearch() {
  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 1000 }}>
      <Stack gap={6}>
        <H1>The big picture</H1>
        <Text tone="secondary">
          Advertisers need to know which video their ad appears next to. Old methods are fading or too blunt.
        </Text>
      </Stack>

      <Grid columns={4} gap={16}>
        <Stat value="54%" label="Safe news pages wrongly blocked by keywords (one study)" tone="danger" />
        <Stat value="41%" label="Marketers relying mainly on what a video is about" tone="info" />
        <Stat value="$431K" label="Of every $1M that reaches a quality ad view" tone="warning" />
        <Stat value="30%+" label="YouTube content unsuitable for most big brands" tone="warning" />
      </Grid>
      <Text tone="tertiary" size="small">Source: industry reports reviewed in the research folder. Figures come from different studies.</Text>

      <Divider />

      <Grid columns={2} gap={20} align="start">
        <Stack gap={10}>
          <H2>Two old ways, both weak</H2>
          <Table
            headers={["Method", "Problem"]}
            rows={[
              ["Following people (cookies)", "Disappearing because of privacy laws and browsers"],
              ["Blocking scary words", "Cannot tell news from violence, so it blocks good videos"],
            ]}
          />
          <Callout tone="success" title="Our approach">
            Understand what the video is really about, check it is safe for one specific brand, pick the best videos, and learn from results. No tracking of people.
          </Callout>
        </Stack>
        <Stack gap={10}>
          <H2>Who uses it</H2>
          <Table
            headers={["Person", "What they want"]}
            rows={[
              ["Brand safety lead", "Protect the brand without losing reach"],
              ["Media planner", "Best results inside the brief"],
              ["Publisher or creator network", "Prove their videos are ad-friendly"],
              ["Campaign analyst", "Spot problems fast"],
            ]}
          />
        </Stack>
      </Grid>

      <Stack gap={10}>
        <H2>Everyday examples</H2>
        <Table
          headers={["Who", "Wants", "Wants to avoid"]}
          rows={[
            ["Running-shoe brand", "Marathon training and shoe reviews", "Injury or doping scandals"],
            ["Bank", "Calm economic news", "Graphic war footage"],
            ["Food brand", "Joyful cooking videos", "Sad news"],
          ]}
        />
      </Stack>
    </Stack>
  );
}
