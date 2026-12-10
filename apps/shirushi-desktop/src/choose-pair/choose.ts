import { runtime } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { Effect } from "effect";
import { AtomRegistry } from "effect/reactivity";
import type { Choice } from "shirushi-protocol";

import { answerPair } from "#/api/index.ts";
import { pairsAtom } from "#/taste/index.ts";

/** @hime5 shirushi-desktop.choose-pair.answer */
export type Answer = Readonly<{ id: string; choice: Choice }>;

/**
 * @hime5 shirushi-desktop.choose-pair.choose-atom
 * @internal
 */
export const chooseAtom = runtime.fn(
  Effect.fnUntraced(function* choose({ id, choice }: Answer) {
    yield* answerPair(choice)(id);
    const registry = yield* AtomRegistry.AtomRegistry;
    registry.refresh(pairsAtom);
  }),
);
