import {
  Box,
  HStack,
  Input,
  InputGroup,
  InputRightElement,
  IconButton,
  Stack,
  Text,
  VisuallyHidden
} from "@chakra-ui/react";
import { CloseIcon, ChevronDownIcon } from "@chakra-ui/icons";
import { useEffect, useId, useState, type KeyboardEvent, type MouseEvent } from "react";
import { CategoryFieldProps } from "../../types/props";

export const CategoryField = ({
  label = "Category",
  placeholder = "Type to search...",
  value,
  suggestions,
  isLoading,
  onChange,
  hideLabel,
  helperText,
  onClear
}: CategoryFieldProps) => {
  const hasValue = value.trim().length > 0;
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const showDropdown = isOpen && suggestions.length > 0;
  const menuId = useId();

  useEffect(() => {
    if (showDropdown) {
      setHighlightedIndex(suggestions.length ? 0 : -1);
    } else {
      setHighlightedIndex(-1);
    }
  }, [showDropdown, suggestions.length]);

  const selectItem = (item: string) => {
    onChange(item);
    setIsOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!suggestions.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIsOpen(true);
      setHighlightedIndex((prev) => {
        const next = prev + 1 >= suggestions.length ? 0 : prev + 1;
        return next;
      });
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setIsOpen(true);
      setHighlightedIndex((prev) => {
        const next = prev - 1 < 0 ? suggestions.length - 1 : prev - 1;
        return next;
      });
    }
    if (event.key === "Enter" && showDropdown && highlightedIndex >= 0) {
      event.preventDefault();
      selectItem(suggestions[highlightedIndex]);
    }
    if (event.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <Stack spacing={3}>
      {hideLabel ? (
        <VisuallyHidden>{label}</VisuallyHidden>
      ) : (
        <Stack spacing={1}>
          <Text fontWeight={600}>{label}</Text>
          {helperText && (
            <Text color="ink.500" fontSize="sm">
              {helperText}
            </Text>
          )}
        </Stack>
      )}
      <Box position="relative">
        <InputGroup>
          <Input
            placeholder={placeholder}
            value={value}
            isDisabled={isLoading}
            onChange={(event) => {
              onChange(event.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            bg="surface.card"
            borderColor="border.soft"
            focusBorderColor="brand.500"
            shadow="input"
            pr="inputActionsWide"
            h="control"
            role="combobox"
            aria-expanded={showDropdown}
            aria-haspopup="listbox"
            aria-controls={menuId}
            aria-activedescendant={
              highlightedIndex >= 0 ? `${menuId}-option-${highlightedIndex}` : undefined
            }
          />
          <InputRightElement width="inputActionsWide">
            <HStack spacing={1} justify="flex-end" align="center">
              {hasValue && (
                <IconButton
                  aria-label="Clear category"
                  icon={<CloseIcon boxSize={3} />}
                  size="sm"
                  variant="ghost"
                  color="ink.600"
                  border="none"
                  _hover={{ bg: "transparent" }}
                  _active={{ bg: "transparent" }}
                  onClick={() => {
                    (onClear ?? onChange)("");
                    setIsOpen(false);
                  }}
                />
              )}
              <IconButton
                aria-label="Open category list"
                icon={<ChevronDownIcon />}
                size="sm"
                variant="ghost"
                color="ink.600"
                border="none"
                _hover={{ bg: "transparent" }}
                _active={{ bg: "transparent" }}
                isDisabled={isLoading || suggestions.length === 0}
                onClick={() => setIsOpen((prev) => !prev)}
              />
            </HStack>
          </InputRightElement>
        </InputGroup>
        {showDropdown && (
          <Box
            position="absolute"
            top="100%"
            mt="xxs"
            left={0}
            right={0}
            zIndex={2}
            border="subtle"
            borderColor="border.soft"
            borderRadius="md"
            bg="surface.card"
            shadow="dropdown"
            maxH="dropdownMax"
            overflowY="auto"
          >
            {suggestions.map((item, index) => {
              const isActive = index === highlightedIndex;
              return (
                <Box
                  as="button"
                  type="button"
                  key={item}
                  id={`${menuId}-option-${index}`}
                  role="option"
                  aria-selected={isActive}
                  px={3}
                  py={2}
                  w="full"
                  textAlign="left"
                  cursor="pointer"
                  bg={isActive ? "ink.50" : "transparent"}
                  _hover={{ bg: "ink.50" }}
                  onMouseDown={(e: MouseEvent<HTMLButtonElement>) => {
                    e.preventDefault();
                    selectItem(item);
                  }}
                  onMouseEnter={() => setHighlightedIndex(index)}
                >
                  {item}
                </Box>
              );
            })}
          </Box>
        )}
      </Box>
    </Stack>
  );
};
