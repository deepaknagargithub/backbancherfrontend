import { ReactNode, useEffect } from "react";
import { themes } from "./themes";

//Types
interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const theme = themes.light; // you can add logic later to switch to dark

  useEffect(() => {
    // Convert theme to CSS variables
    const cssVars = {
      "--primary": theme.colors.primary.DEFAULT,
      "--primary-foreground": theme.colors.primary.foreground,
      "--background": theme.colors.background.DEFAULT,
      "--background-light": theme.colors.background.light,
      "--foreground": theme.colors.foreground,
      "--card": theme.colors.card,
      "--card-foreground": theme.colors["card-foreground"],
      "--popover": theme.colors.popover,
      "--popover-foreground": theme.colors["popover-foreground"],
      "--secondary": theme.colors.secondary,
      "--secondary-foreground": theme.colors["secondary-foreground"],
      "--muted": theme.colors.muted,
      "--muted-foreground": theme.colors["muted-foreground"],
      "--accent": theme.colors.accent,
      "--accent-foreground": theme.colors["accent-foreground"],
      "--destructive": theme.colors.destructive,
      "--destructive-foreground": theme.colors["destructive-foreground"],
      "--border": theme.colors.border,
      "--input": theme.colors.input,
      "--ring": theme.colors.ring,
      "--radius-sm": theme.radius.sm,
      "--radius-md": theme.radius.md,
      "--radius-lg": theme.radius.lg,
      "--font-sans": theme.typography.fonts.sans,
    };

    // Apply theme variables to :root
    const root = document.documentElement;
    Object.entries(cssVars).forEach(([key, value]) => {
      root.style.setProperty(key, value as string);
    });

    // Cleanup function
    return () => {
      Object.keys(cssVars).forEach((key) => {
        root.style.removeProperty(key);
      });
    };
  }, [theme]);

  return <>{children}</>;
}
