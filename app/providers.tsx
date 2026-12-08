"use client";

import { ChakraProvider } from "@chakra-ui/react";
import theme from "./theme";

// O projeto é dark-mode only: o Chakra nunca lê nem grava preferência de tema.
const darkOnly = { type: "localStorage" as const, get: () => "dark" as const, set: () => {} };

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ChakraProvider theme={theme} colorModeManager={darkOnly}>
      {children}
    </ChakraProvider>
  );
}
