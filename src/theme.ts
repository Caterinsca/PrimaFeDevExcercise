import { extendTheme, ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
  initialColorMode: "light",
  useSystemColorMode: false
};

const spacing = {
  xxs: "0.25rem",
  xs: "0.5rem",
  sm: "0.75rem",
  md: "1rem",
  lg: "1.5rem",
  xl: "2rem",
  "2xl": "3rem",
  "3xl": "4rem",
  inputActions: "3.75rem",
  inputActionsWide: "5.5rem",
  inputIconPlaceholder: "1.25rem",
  inputIconButton: "1.75rem"
};

const feedback = {
  like: {
    color: "sage.800",
    bg: "sage.200",
    hoverBg: "sage.300"
  },
  dislike: {
    color: "brand.700",
    bg: "brand.100",
    hoverBg: "brand.200"
  }
};

const theme = extendTheme({
  config,
  space: spacing,
  sizes: {
    page: "100rem",
    control: "2.75rem",
    controlIcon: "2rem",
    controlIconSm: "1.75rem",
    thumbSm: "3.5rem",
    thumbMd: "4rem",
    dropdownMax: "22.5rem",
    cardMin: "20rem",
    previewTitle: "15rem"
  },
  semanticTokens: {
    colors: {
      "surface.card": "white",
      "surface.panel": "white",
      "border.soft": "ink.100",
      "text.muted": "ink.600",
      "status.errorBg": "brand.50",
      "status.errorBorder": "brand.100",
      "status.errorText": "brand.700",
      "feedback.like": feedback.like.color,
      "feedback.likeBg": feedback.like.bg,
      "feedback.likeHover": feedback.like.hoverBg,
      "feedback.dislike": feedback.dislike.color,
      "feedback.dislikeBg": feedback.dislike.bg,
      "feedback.dislikeHover": feedback.dislike.hoverBg
    }
  },
  radii: {
    md: "0.75rem",
    lg: "1rem"
  },
  borders: {
    subtle: "1px solid"
  },
  shadows: {
    card: "0 0.625rem 1.875rem rgba(42, 34, 28, 0.08)",
    dropdown: "0 0.75rem 1.75rem rgba(42, 34, 28, 0.12)",
    input: "0 0.125rem 0.375rem rgba(42, 34, 28, 0.05)"
  },
  fonts: {
    heading: "'Space Grotesk', 'Manrope', system-ui, sans-serif",
    body: "'Manrope', system-ui, sans-serif"
  },
  colors: {
    brand: {
      50: "#fffaf3",
      100: "#ffe9d6",
      200: "#ffd4b0",
      300: "#fbbf8a",
      400: "#f2a567",
      500: "#e1874a",
      600: "#c26c37",
      700: "#9c532b",
      800: "#743a1f",
      900: "#4c2614"
    },
    sage: {
      50: "#f9fbf6",
      100: "#edf3e6",
      200: "#dbe5cf",
      300: "#c7d3b6",
      400: "#b0c19e",
      500: "#95a684",
      600: "#778669",
      700: "#5c6a51",
      800: "#404936",
      900: "#252c20"
    },
    ink: {
      50: "#fbfaf8",
      100: "#eee9e1",
      200: "#ddd4c9",
      300: "#c9bcaf",
      400: "#b5a592",
      500: "#9b8874",
      600: "#7e6d5c",
      700: "#635545",
      800: "#463b2f",
      900: "#2a221c"
    }
  },
  styles: {
    global: {
      body: {
        bg: "sage.50",
        color: "ink.800",
        minHeight: "100vh"
      }
    }
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: 600
      },
      variants: {
        solid: {
          bg: "brand.500",
          color: "white",
          _hover: { bg: "brand.600" },
          _active: { bg: "brand.700" }
        },
        ghost: {
          color: "brand.600",
          _hover: { bg: "brand.50" }
        }
      }
    },
    Badge: {
      baseStyle: {
        textTransform: "none",
        borderRadius: "full",
        px: 3,
        py: 1
      }
    }
  }
});

export default theme;
