import {
  Box,
  Button,
  Card,
  CardBody,
  Heading,
  Flex,
  HStack,
  IconButton,
  Image,
  Link,
  Stack,
  Text
} from "@chakra-ui/react";
import { RepeatIcon } from "@chakra-ui/icons";
import { FaThumbsDown, FaThumbsUp } from "react-icons/fa6";
import { RecommendationCardProps } from "../../types/props";
import { Pill } from "../atoms/Pill";

export const RecommendationCard = ({
  recommendation,
  isLoading,
  error,
  onRefresh,
  onFeedback
}: RecommendationCardProps) => {
  return (
    <Card variant="outline" borderColor="border.soft" bg="surface.panel" shadow="card" minH="cardMin">
      <CardBody>
        <Stack spacing={4}>
          <Heading size="md">Suggestion</Heading>
          {isLoading && (
            <Stack>
              <Text>Loading...</Text>
            </Stack>
          )}

          {!isLoading && error && (
            <Box bg="status.errorBg" border="subtle" borderColor="status.errorBorder" p={3} rounded="md">
              <Text color="status.errorText">{error}</Text>
            </Box>
          )}

          {!isLoading && !recommendation && !error && (
            <Text color="ink.600">Select preferences and click "Get a recipe" to start.</Text>
          )}

          {!isLoading && recommendation && (
            <Stack spacing={3}>
              <Image
                src={recommendation.thumbnail}
                alt={recommendation.name}
                rounded="lg"
                border="subtle"
                borderColor="border.soft"
                objectFit="cover"
                fallbackSrc="https://placehold.co/600x400?text=meal"
              />
              <Heading size="md">{recommendation.name}</Heading>
              <HStack spacing={2}>
                {recommendation.area && <Pill label={recommendation.area} colorScheme="sage" />}
                {recommendation.category && <Pill label={recommendation.category} colorScheme="brand" />}
              </HStack>
              {recommendation.source && (
                <Link href={recommendation.source} isExternal color="brand.500" fontWeight={600}>
                  Go to recipe
                </Link>
              )}
              <Text noOfLines={3} color="text.muted">
                {recommendation.instructions ?? "Description not available."}
              </Text>

              <Flex
                align="center"
                gap={{ base: "sm", md: "md" }}
                flexWrap="wrap"
              >
                <Button
                  variant="outline"
                  size="md"
              leftIcon={<RepeatIcon />}
                  onClick={onRefresh}
                  whiteSpace="nowrap"
                  px={{ base: "md", md: "lg" }}
                  minW="8rem"
                  alignSelf="flex-start"
                >
                  New idea
                </Button>
                <HStack spacing={{ base: "sm", md: "md" }} ml={{ base: "auto", sm: "auto" }}>
                  <IconButton
                    color="feedback.like"
                    bg="feedback.likeBg"
                    size="md"
                    aria-label="Like"
                    icon={<FaThumbsUp />}
                    onClick={() => onFeedback(true)}
                    borderRadius="md"
                    minW="3rem"
                    _hover={{ bg: "feedback.likeHover" }}
                  />
                  <IconButton
                    variant="ghost"
                    color="feedback.dislike"
                    bg="feedback.dislikeBg"
                    size="md"
                    aria-label="Dislike"
                    icon={<FaThumbsDown />}
                    onClick={() => onFeedback(false)}
                    borderRadius="md"
                    minW="3rem"
                    _hover={{ bg: "feedback.dislikeHover" }}
                  />
                </HStack>
              </Flex>
            </Stack>
          )}
        </Stack>
      </CardBody>
    </Card>
  );
};
