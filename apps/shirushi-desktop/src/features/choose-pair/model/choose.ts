import { runtime } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { Effect } from "effect";
import { AtomRegistry } from "effect/reactivity";
import type { Choice } from "shirushi-protocol";

import { pairsAtom } from "#/entities/taste/index.ts";
import { answerPair } from "#/shared/api/index.ts";

export type Answer = Readonly<{ id: string; choice: Choice }>;

/** @internal */
export const chooseAtom = runtime.fn(
  Effect.fnUntraced(function* choose({ id, choice }: Answer) {
    yield* answerPair(choice)(id);
    const registry = yield* AtomRegistry.AtomRegistry;
    registry.refresh(pairsAtom);
  }),
);
