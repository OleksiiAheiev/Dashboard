import { ThemeProvider as SCThemeProvider } from "styled-components";

import React, {
  FC,
  PropsWithChildren,
  useCallback,
  useMemo,
  useState
} from "react";

import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { createTheme } from "@mui/material/styles";

import { useMuiLocale } from "@utils/hooks/useMuiLocale";
import { ThemeMode, ThemeContextValue } from "./ThemeProvider.types";
import { getThemeOptions, INITIAL_THEME_MODE, ThemeContext } from "./ThemeProvider.context";

export const ThemeProvider: FC<PropsWithChildren> = ({ children }) => {
  const [mode, setMode] = useState<ThemeMode>(INITIAL_THEME_MODE);
  const locale = useMuiLocale();
  const theme = createTheme(getThemeOptions(mode), locale);

  const setThemeMode = useCallback(
    (themeMode: ThemeMode) => {
      setMode(themeMode);
    },
    []
  );

  const contextValue: ThemeContextValue = useMemo(
    () => ({
      mode,
      theme,
      setThemeMode
    }),
    [mode, theme, setThemeMode]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      <SCThemeProvider theme={theme}>
        <MuiThemeProvider theme={theme}>{children}</MuiThemeProvider>
      </SCThemeProvider>
    </ThemeContext.Provider>
  );
};
