import { useMemo } from "react";

import { PairList } from "#/choose-pair/index.ts";
import { StatementList } from "#/judge-statement/index.ts";

import type { Tab } from "./taste-tabs.tsx";
import { useWaiting } from "./use-waiting.ts";

export const useTasteTabs = (): readonly [Tab, Tab] => {
  const { pairs, statements } = useWaiting();
  return useMemo(
    (): readonly [Tab, Tab] => [
      { id: "pairs", label: "二択", waiting: pairs, panel: <PairList /> },
      { id: "statements", label: "AI の見立て", waiting: statements, panel: <StatementList /> },
    ],
    [pairs, statements],
  );
};
