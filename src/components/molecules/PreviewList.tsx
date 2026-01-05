import { Button, HStack, Image, SimpleGrid, Skeleton, Stack, Text } from "@chakra-ui/react";
import { PreviewListProps } from "../../types/props";

export const PreviewList = ({ meals, isLoading, onSelect }: PreviewListProps) => {
  if (!meals.length && !isLoading) return null;

  return (
    <Stack spacing={2}>
      <Text fontWeight={600}>Quick preview</Text>
      <SimpleGrid columns={1} spacing={{ base: "md", sm: "lg" }}>
        {(isLoading ? [1, 2, 3] : meals).map((item) => {
          const key = typeof item === "number" ? item : item.id;
          const name = typeof item === "number" ? "Loading..." : item.name;
          const thumbnail = typeof item === "number" ? "" : item.thumbnail;
          return (
            <Skeleton isLoaded={!isLoading} key={key} rounded="md">
              <HStack
                spacing={3}
                border="subtle"
                borderColor="border.soft"
                p={2}
                rounded="md"
                bg="surface.card"
                justify="space-between"
                align="center"
              >
                <HStack spacing={3} align="center">
                  <Image
                    src={thumbnail}
                    alt={name}
                    boxSize={{ base: "thumbSm", md: "thumbSm" }}
                    rounded="md"
                    objectFit="cover"
                    fallbackSrc="https://placehold.co/112x112?text=meal"
                  />
                  <Text fontWeight={600} noOfLines={3} maxW="previewTitle">
                    {name}
                  </Text>
                </HStack>
                {typeof item !== "number" && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onSelect(item.id)}
                    whiteSpace="nowrap"
                    px={{ base: "md", md: "lg" }}
                    minW="5.5rem"
                    flexShrink={0}
                  >
                    Open
                  </Button>
                )}
              </HStack>
            </Skeleton>
          );
        })}
      </SimpleGrid>
    </Stack>
  );
};
