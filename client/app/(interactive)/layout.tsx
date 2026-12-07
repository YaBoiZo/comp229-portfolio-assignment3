"use client";
import type { ReactNode } from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ThemeProvider, createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: { primary: { main: "#137d6b" }, secondary: { main: "#071b24" } },
  typography: { fontFamily: "Arial, Helvetica, sans-serif" },
  shape: { borderRadius: 10 },
});

export default function InteractiveLayout({ children }: { children: ReactNode }) {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </AppRouterCacheProvider>
  );
}
