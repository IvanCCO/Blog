import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  config: {
    initialColorMode: "dark",
    useSystemColorMode: false,
  },
  fonts: {
    heading: "var(--font-heading), Georgia, serif",
    body: 'Georgia, "Times New Roman", serif',
    mono: 'Georgia, "Times New Roman", serif',
  },
  semanticTokens: {
    colors: {
      "text.primary": { default: "#eee9f3" },
      "text.reading": { default: "#c8c1d0" },
      "text.secondary": { default: "#afa6ba" },
      "text.link": { default: "#e9def4" },
    },
  },
  fontSizes: {
    caption: "0.875rem",
    bookAuthor: "0.8125rem",
    cardTitle: "1rem",
    cardDescription: "0.9375rem",
    article: "1.125rem",
    pageTitle: "clamp(1.75rem, 2.5vw, 2.25rem)",
  },
  lineHeights: { reading: 1.75 },
  // At 16px, reading lines are 28px; spacing follows half-line intervals.
  space: {
    readingParagraph: "0.875rem",
    readingGroup: "2.625rem",
  },
  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },
});

export default theme;
