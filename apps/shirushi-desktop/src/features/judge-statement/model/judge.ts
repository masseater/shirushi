import { runtime } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { Effect } from "effect";
import { AtomRegistry } from "effect/reactivity";
import type { Judgement } from "shirushi-protocol";

import { judgeStatement } from "#/shared/api/index.ts";
import { statementsAtom } from "#/shared/taste/index.ts";

export type Verdict = Readonly<{ id: string; judgement: Judgement }>;

/** @internal */
export const judgeAtom = runtime.fn(
  Effect.fnUntraced(function* judge({ id, judgement }: Verdict) {
    yield* judgeStatement(judgement)(id);
    const registry = yield* AtomRegistry.AtomRegistry;
    registry.refresh(statementsAtom);
  }),
);
