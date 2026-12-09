import { runtime, savedRange } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { Array as Arr, Effect } from "effect";
import { AtomRegistry } from "effect/reactivity";

import { marksAtom, posted } from "#/mark/index.ts";

import { aspectsAtom, verbAtom, wordsAtom } from "./draft.ts";

/** @hime5 shirushi-desktop.mark-range.empty-words */
const EMPTY = "";

/**
 * @hime5 shirushi-desktop.mark-range.save-atom
 * @internal
 */
export const saveAtom = runtime.fn(
  Effect.fnUntraced(function* save() {
    const drafted = yield* AtomRegistry.AtomRegistry;
    const verb = drafted.get(verbAtom);
    const aspects = drafted.get(aspectsAtom);
    const words = drafted.get(wordsAtom);
    const registry = yield* savedRange((opened, { from, to }) =>
      posted(opened)({ song: opened.media, from, to, verb, aspects, words }),
    );
    registry.set(aspectsAtom, Arr.empty());
    registry.set(wordsAtom, EMPTY);
    registry.refresh(marksAtom);
  }),
);
