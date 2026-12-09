import { RegistryProvider } from "@effect/atom-react";
import { startScreenTelemetry } from "@r_masseater/masseater-utils/desktop-shell/telemetry";
import { followColorScheme } from "@r_masseater/masseater-utils/ui/color-scheme";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { MarkingPage } from "#/marking/index.ts";

startScreenTelemetry("shirushi-screen");

followColorScheme();

/** @hime5 shirushi-desktop.app.mount-root */
const root = document.querySelector("#root");

if (root !== null) {
  createRoot(root).render(
    <StrictMode>
      <RegistryProvider>
        <MarkingPage />
      </RegistryProvider>
    </StrictMode>,
  );
}
