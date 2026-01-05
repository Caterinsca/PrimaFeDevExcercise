import {
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  Flex,
  Heading,
  Stack,
  Text
} from "@chakra-ui/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";
import { PreferenceCardProps } from "../../types/props";
import { SelectField } from "../atoms/SelectField";
import { PreviewList } from "../molecules/PreviewList";
import { Pill } from "../atoms/Pill";

export const RecipeStepsCard = ({
  step,
  form,
  areas,
  filteredCategories,
  areaSuggestions,
  categorySuggestions,
  areaLoading,
  categoryLoading,
  referenceError,
  previewMeals,
  previewLoading,
  disabledSubmit,
  isFetchingRecommendation,
  onChange,
  onNext,
  onBack,
  onSubmit,
  onSelectPreview
}: PreferenceCardProps) => {
  return (
    <Card variant="outline" borderColor="border.soft" bg="surface.panel" shadow="card">
      <CardHeader>
        <Heading size="md">Step {step} of 2</Heading>
      </CardHeader>
      <CardBody>
        <Stack spacing={6}>
          {step === 1 && (
            <Box>
              <Stack direction={{ base: "column", md: "row" }} spacing={3}>
                <SelectField
                  label="Cuisine / Area"
                  placeholder="Select or type a cuisine"
                  options={areas}
                  isLoading={areaLoading}
                  value={form.area}
                  onChange={(value) => onChange({ area: value, category: "" })}
                  onClear={() => onChange({ area: "", category: "" })}
                  searchable
                  suggestions={areaSuggestions}
                />
              </Stack>
            </Box>
          )}

          {step === 2 && (
            <Box>
              <Stack spacing={4}>
                {form.area && (
                  <Box color="text.muted" fontSize="sm" display="flex" alignItems="center" gap={2}>
                    Cuisine selected:
                    <Pill label={form.area} colorScheme="sage" />
                  </Box>
                )}
                <SelectField
                  label="Category (live search)"
                  placeholder="Select or type a category"
                  value={form.category}
                  isLoading={categoryLoading}
                  onChange={(value) => onChange({ category: value })}
                  onClear={() => onChange({ category: "" })}
                  searchable
                  suggestions={categorySuggestions}
                  options={filteredCategories}
                />
                <PreviewList
                  meals={previewMeals}
                  isLoading={previewLoading}
                  onSelect={onSelectPreview}
                />
              </Stack>
            </Box>
          )}

          {referenceError && (
            <Box bg="status.errorBg" border="subtle" borderColor="status.errorBorder" p={3} borderRadius="md">
              <Text color="status.errorText">{referenceError}</Text>
            </Box>
          )}

          <Flex
            justify="space-between"
            align="center"
            gap={{ base: "sm", md: "md" }}
            flexWrap="wrap"
            rowGap={{ base: "sm", md: 0 }}
          >
            {step === 2 ? (
              <Button
                variant="outline"
                size="md"
                leftIcon={<ChevronLeftIcon />}
                onClick={onBack}
                whiteSpace="nowrap"
                px={{ base: "md", md: "lg" }}
              >
                Back
              </Button>
            ) : (
              <Box />
            )}
            {step === 1 ? (
              <Button
                variant="outline"
                size="md"
                rightIcon={<ChevronRightIcon />}
                onClick={onNext}
                isDisabled={!form.area}
                whiteSpace="nowrap"
                px={{ base: "md", md: "lg" }}
              >
                Next
              </Button>
            ) : (
              <Button
                size="md"
                onClick={onSubmit}
                isLoading={isFetchingRecommendation}
                isDisabled={disabledSubmit}
                whiteSpace="nowrap"
                px={{ base: "md", md: "lg" }}
              >
                Get a recipe
              </Button>
            )}
          </Flex>
        </Stack>
      </CardBody>
    </Card>
  );
};
