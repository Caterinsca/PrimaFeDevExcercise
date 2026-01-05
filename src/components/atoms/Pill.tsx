import { Tag, TagLabel } from "@chakra-ui/react";

type PillProps = {
  label: string;
  colorScheme?: string;
};

export const Pill = ({ label, colorScheme = "brand" }: PillProps) => (
  <Tag
    size="md"
    variant="subtle"
    colorScheme={colorScheme}
    borderRadius="full"
    px={3}
    py={1}
  >
    <TagLabel>{label}</TagLabel>
  </Tag>
);
