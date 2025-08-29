// src/test-utils.js
import React from "react";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme";

export function renderWithRouterUI(ui, { route = "/", entries, ...opts } = {}) {
  return render(
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <MemoryRouter initialEntries={entries ?? [route]}>{ui}</MemoryRouter>
    </ThemeProvider>,
    opts
  );
}
