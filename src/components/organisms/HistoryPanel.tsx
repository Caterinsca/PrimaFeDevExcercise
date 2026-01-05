import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Box,
  Flex,
  Heading,
  HStack,
  Image,
  Stack,
  StackDivider,
  Text
} from "@chakra-ui/react";
import { FaThumbsDown, FaThumbsUp } from "react-icons/fa6";
import { HistoryPanelProps } from "../../types/props";

export const FeedbacksPanel = ({ history }: HistoryPanelProps) => {
  return (
    <Accordion allowToggle defaultIndex={history.length ? [0] : []}>
      <AccordionItem
        border="subtle"
        borderColor="border.soft"
        borderRadius="md"
        overflow="hidden"
        bg="surface.panel"
        _first={{
          borderTopLeftRadius: "md",
          borderTopRightRadius: "md"
        }}
        _last={{
          borderBottomLeftRadius: "md",
          borderBottomRightRadius: "md"
        }}
      >
        <h2>
          <AccordionButton _expanded={{ bg: "surface.panel" }} bg="surface.panel" px={4} py={3}>
            <Box flex="1" textAlign="left">
              <Heading size="md">Feedbacks</Heading>
              <Text color="text.muted" fontSize="sm">Previous choices with like/dislike feedback.</Text>
            </Box>
            <AccordionIcon />
          </AccordionButton>
        </h2>
        <AccordionPanel p={4} bg="surface.panel">
          {history.length === 0 ? (
            <Text color="text.muted">No saved choices yet.</Text>
          ) : (
            <Stack divider={<StackDivider />} spacing={4}>
              {history.map((item) => (
                <Flex key={item.id} align="center" justify="space-between">
                  <HStack spacing={4}>
                    <Image
                      src={item.meal.thumbnail}
                      alt={item.meal.name}
                      boxSize="thumbMd"
                      objectFit="cover"
                      rounded="md"
                      fallbackSrc="https://placehold.co/128x128?text=meal"
                    />
                    <Box>
                      <Heading size="sm">{item.meal.name}</Heading>
                      <Text color="text.muted" fontSize="sm">
                        {new Date(item.decidedAt).toLocaleString()}
                      </Text>
                      <Text fontSize="sm" color="text.muted">
                        {item.criteria.area || item.meal.area || "N/D"}
                        {item.criteria.category ? ` · ${item.criteria.category}` : ""}
                      </Text>
                    </Box>
                  </HStack>
                  <Box
                    w="2.5rem"
                    h="2.5rem"
                    rounded="full"
                    color={item.liked ? "feedback.like" : "feedback.dislike"}
                    display="inline-flex"
                    alignItems="center"
                    justifyContent="center"
                    flexShrink={0}
                  >
                    {item.liked ? <FaThumbsUp /> : <FaThumbsDown />}
                  </Box>
                </Flex>
              ))}
            </Stack>
          )}
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
};
