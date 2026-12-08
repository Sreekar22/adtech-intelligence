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

export default function LandscapeCatalog() {
  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 1000 }}>
      <Stack gap={6}>
        <H1>What already exists, and what we reuse</H1>
        <Text tone="secondary">
          Nobody has built the whole thing for free, but there are many good building blocks and ideas.
        </Text>
      </Stack>

      <Grid columns={4} gap={16}>
        <Stat value="~50" label="Open-source projects reviewed" />
        <Stat value="13" label="Industry reports" />
        <Stat value="7" label="Research papers" />
        <Stat value="16" label="Commercial products" />
      </Grid>

      <Divider />

      <Grid columns={2} gap={20} align="start">
        <Stack gap={10}>
          <H2>Ready-made pieces we use</H2>
          <Table
            headers={["Need", "What we use"]}
            rows={[
              ["Standard video topic list", "IAB Content Taxonomy"],
              ["Safety categories", "IAB 11 sensitive categories"],
              ["Detect language", "lingua-py"],
              ["Speech to text (optional)", "faster-whisper"],
              ["Spot rude or hateful language", "detoxify, topic sorters"],
              ["Hide personal data", "Presidio"],
              ["Learn which videos work", "MABWiser"],
              ["Find hidden themes", "BERTopic"],
            ]}
          />
        </Stack>
        <Stack gap={10}>
          <H2>Good ideas we copy (not the code)</H2>
          <Table
            headers={["Idea", "How we use it"]}
            rows={[
              ["Timeline of a video with scores", "The video timeline screen"],
              ["Fit multiplied by safety", "Clicks can never beat safety"],
              ["Cap budget per channel", "Budget rules"],
              ["Mark picks as proven or new", "Badges on picks"],
              ["Pre-calculate dashboard numbers", "A trustworthy assistant"],
              ["Compare title with speech", "Catches misleading titles"],
              ["Big AI only for unclear cases", "Saves computing time"],
              ["Not checked is not safe", "No unchecked video is ever safe"],
            ]}
          />
        </Stack>
      </Grid>

      <Grid columns={2} gap={20} align="start">
        <Callout tone="warning" title="Things we avoid">
          Strict licences that could force us to open our code, paid AI services, and bulk scraping of YouTube.
        </Callout>
        <Callout tone="info" title="What research tells us">
          Reading only the text gets about 97% as good as AI that also watches pictures, so we start with text. Pictures still catch about 8% of cases that text misses, and we say so openly.
        </Callout>
      </Grid>

      <Stack gap={10}>
        <H2>Datasets we can use, by capability</H2>
        <Table
          headers={["Capability", "Best datasets", "Licence"]}
          rows={[
            ["Video content", "Oxylabs YouTube sample, YouTube-Commons", "Training rights / CC BY 4.0"],
            ["Topic and mood", "IAB news sets, GoEmotions, Webis Clickbait", "Apache / CC BY"],
            ["Brand safety", "Jigsaw, HateXplain, Aegis 2.0, HateCheck, XSTest", "CC0 / MIT / CC BY"],
            ["Matching", "ContextIQ Val sets, our own campaign briefs", "Apache repo / ours"],
            ["Optimising", "Open Bandit (26M records), Kaggle ad sets", "CC BY 4.0 / CC0"],
            ["AI assistant", "Spider, BIRD, our own 45 questions", "CC BY-SA / ours"],
            ["Gaps we label ourselves", "Piracy, terrorism, social issues, brand fit", "Ours"],
          ]}
        />
        <Text tone="tertiary" size="small">
          Non-commercial sets (Criteo, ToxicChat, BeaverTails, ai4privacy) are used for testing only. Full list in the landscape report, section 7.
        </Text>
      </Stack>

      <Stack gap={10}>
        <H2>Our build plan</H2>
        <Table
          headers={["Reuse", "Build ourselves"]}
          rows={[
            [
              "Topic list, safety categories, language and speech tools, safety signals, learning library, test sets",
              "Brand score engine, matching engine, simulator, dashboard, AI assistant",
            ],
          ]}
        />
      </Stack>
    </Stack>
  );
}
