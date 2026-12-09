import { useAtom } from "@effect/atom-react";
import { useCallback } from "react";
import type { ReactNode } from "react";
import type { Verb } from "shirushi-protocol";

import { VERB_LABELS } from "#/config/index.ts";
import { TOGGLE } from "#/ui/index.ts";

import { verbAtom } from "./draft.ts";

export const VerbButton = ({ verb }: Readonly<{ verb: Verb }>): ReactNode => {
  const [chosen, choose] = useAtom(verbAtom);
  const pick = useCallback(() => {
    choose(verb);
  }, [choose, verb]);
  return (
    <button type="button" aria-pressed={chosen === verb} className={TOGGLE} onClick={pick}>
      {VERB_LABELS[verb]}
    </button>
  );
};
