import { runtime } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { Effect } from "effect";
import { AtomRegistry } from "effect/reactivity";
import type { Judgement } from "shirushi-protocol";

import { judgeStatement } from "#/api/index.ts";
import { statementsAtom } from "#/taste/index.ts";

/** @hime5 shirushi-desktop.judge-statement.verdict */
export type Verdict = Readonly<{ id: string; judgement: Judgement }>;

/**
 * @hime5 shirushi-desktop.judge-statement.judge-atom
 * @internal
 */
export const judgeAtom = runtime.fn(
  Effect.fnUntraced(function* judge({ id, judgement }: Verdict) {
    yield* judgeStatement(judgement)(id);
    const registry = yield* AtomRegistry.AtomRegistry;
    registry.refresh(statementsAtom);
  }),
);
