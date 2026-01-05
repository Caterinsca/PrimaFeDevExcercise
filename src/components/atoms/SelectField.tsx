import {
  Box,
  IconButton,
  Input,
  InputGroup,
  InputRightElement,
  Text
} from "@chakra-ui/react";
import { CloseIcon, ChevronDownIcon } from "@chakra-ui/icons";
import { useEffect, useId, useMemo, useState, type KeyboardEvent } from "react";
import { SelectFieldProps } from "../../types/props";

export const SelectField = ({
  label,
  options,
  placeholder,
  value,
  onChange,
  isLoading,
  searchable = false,
  suggestions = [],
  onClear
}: SelectFieldProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const hasValue = value.trim().length > 0;
  const list = useMemo(
    () => (searchable ? suggestions : options),
    [options, searchable, suggestions]
  );
  const showDropdown = isOpen && list.length > 0;
  const menuId = useId();

  useEffect(() => {
    if (showDropdown) {
      setHighlightedIndex(list.length ? 0 : -1);
    } else {
      setHighlightedIndex(-1);
    }
  }, [showDropdown, list.length]);

  const selectItem = (item: string) => {
    onChange(item);
    setIsOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!list.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIsOpen(true);
      setHighlightedIndex((prev) => {
        const next = prev + 1 >= list.length ? 0 : prev + 1;
        return next;
      });
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setIsOpen(true);
      setHighlightedIndex((prev) => {
        const next = prev - 1 < 0 ? list.length - 1 : prev - 1;
        return next;
      });
    }
    if (event.key === "Enter" && showDropdown && highlightedIndex >= 0) {
      event.preventDefault();
      selectItem(list[highlightedIndex]);
    }
    if (event.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <Box flex="1">
      <Text fontWeight={600} mb={1}>
        {label}
      </Text>
      <Box position="relative">
        <InputGroup>
          <Input
            placeholder={placeholder ?? "Select"}
            value={value}
            readOnly={!searchable}
            isDisabled={isLoading}
            onChange={(event) => {
              onChange(event.target.value);
              if (searchable) setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            bg="surface.card"
            borderColor="border.soft"
            focusBorderColor="brand.500"
            shadow="input"
            pr="inputActions"
            h="control"
            cursor={!searchable ? "pointer" : "text"}
            role="combobox"
            aria-expanded={showDropdown}
            aria-haspopup="listbox"
            aria-controls={menuId}
            aria-activedescendant={
              highlightedIndex >= 0 ? `${menuId}-option-${highlightedIndex}` : undefined
            }
          />
          <InputRightElement
            width="inputActions"
            display="inline-flex"
            alignItems="center"
            justifyContent="flex-end"
            gap={1}
            height="100%"
            top="50%"
            transform="translateY(-50%)"
          >
            {searchable ? (
              hasValue ? (
                <IconButton
                  aria-label={`Clear ${label}`}
                  icon={<CloseIcon boxSize={2.5} />}
                  size="xs"
                  variant="ghost"
                  color="ink.600"
                  border="none"
                  _hover={{ bg: "transparent" }}
                  _active={{ bg: "transparent" }}
                  height="inputIconButton"
                  minW="inputIconButton"
                  onClick={() => {
                    (onClear ?? onChange)("");
                    setIsOpen(false);
                  }}
                />
              ) : (
                <Box w="inputIconPlaceholder" height="inputIconButton" />
              )
            ) : (
              <Box w="inputIconPlaceholder" height="inputIconButton" />
            )}
            <IconButton
              aria-label={`Open ${label} list`}
              icon={<ChevronDownIcon boxSize={4} />}
              size="sm"
              variant="ghost"
              color="ink.600"
              border="none"
              _hover={{ bg: "transparent" }}
              _active={{ bg: "transparent" }}
              height="controlIcon"
              minW="controlIcon"
              isDisabled={isLoading || list.length === 0}
              onClick={() => setIsOpen((prev) => !prev)}
            />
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
            onMouseDown={(e) => e.preventDefault()}
          >
            {list.map((item, index) => {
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
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onClick={() => selectItem(item)}
                >
                  {item}
                </Box>
              );
            })}
          </Box>
        )}
      </Box>
    </Box>
  );
};
