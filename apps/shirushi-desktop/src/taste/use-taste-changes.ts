import { useAtomRefresh } from "@effect/atom-react";
import { useFollowing } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { useCallback } from "react";

import { forecastsAtom, pairsAtom, statementsAtom } from "./taste.ts";

/** @hime5 shirushi-desktop.taste.changed-event */
const CHANGED = "shirushi://taste-changed";

export const useTasteChanges = (): void => {
  const pairs = useAtomRefresh(pairsAtom);
  const statements = useAtomRefresh(statementsAtom);
  const forecasts = useAtomRefresh(forecastsAtom);
  const refresh = useCallback(() => {
    pairs();
    statements();
    forecasts();
  }, [pairs, statements, forecasts]);
  useFollowing({ event: CHANGED, refresh });
};
