import { Container, Grid, GridItem, Heading, Stack, Text } from "@chakra-ui/react";
import { MainPageProps } from "../../types/props";
import { RecipeStepsCard } from "../organisms/PreferenceCard";
import { RecommendationCard } from "../organisms/RecommendationCard";
import { FeedbacksPanel } from "../organisms/HistoryPanel";

export const RecipePage = ({ preferenceProps, recommendationProps, history }: MainPageProps) => (
  <Container
    maxW={{ base: "full", lg: "6xl", xl: "page" }}
    w="full"
    px={{ base: "lg", sm: "xl", md: "2xl", lg: "3xl" }}
    py={{ base: "xl", md: "2xl" }}
    mx="auto"
  >
    <Stack spacing={6}>
      <Stack spacing={1}>
        <Heading size="lg">Recipe recommender</Heading>
        <Text color="text.muted">
          Two steps: choose cuisine and category. Cuisine refines category options; category has live
          search with previews.
        </Text>
      </Stack>

      <Grid
        templateColumns={{
          base: "1fr",
          lg: "repeat(2, minmax(0, 1fr))",
          xl: "repeat(3, minmax(0, 1fr))"
        }}
        gap={{ base: "lg", md: "xl" }}
        alignItems="start"
      >
        <GridItem colSpan={{ base: 1, lg: 1 }} minW={0}>
          <RecipeStepsCard {...preferenceProps} />
        </GridItem>

        <GridItem colSpan={{ base: 1, lg: 1 }} minW={0}>
          <RecommendationCard {...recommendationProps} />
        </GridItem>

        <GridItem colSpan={{ base: 1, lg: 2, xl: 1 }} minW={0}>
          <FeedbacksPanel history={history} />
        </GridItem>
      </Grid>
    </Stack>
  </Container>
);
