import {
  tauriAppConfig,
  tauriAppTasks,
  tauriCargoTest,
  tauriReleaseTasks,
} from "@r_masseater/masseater-utils/desktop-shell/vite";
import { cargoInputs } from "@r_masseater/msch/cargo-inputs";
import { Option } from "effect";
import { defineConfig } from "vite-plus";

/** @hime5 shirushi-desktop.vite.crate */
const crate = {
  crate: "shirushi",
  input: await cargoInputs({ directory: import.meta.dirname }),
};

export default defineConfig({
  msch: {
    dependencies: {
      "Browsers are auto-instrumented only by the official OpenTelemetry Browser SDK": {
        use: ["instrumentation"],
      },
    },
  },
  ...tauriAppConfig({ devPort: 1450, viewport: Option.none() }),
  run: {
    tasks: {
      ...tauriAppTasks(),
      "cargo-test": tauriCargoTest(crate),
      verify: { command: [], dependsOn: ["screen"] },
      ...tauriReleaseTasks(),
    },
  },
});
