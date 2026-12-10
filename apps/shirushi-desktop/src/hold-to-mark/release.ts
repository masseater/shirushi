import { openedAtom, runtime } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { Effect, Option } from "effect";
import { AtomRegistry } from "effect/reactivity";

import { marksAtom, posted } from "#/mark/index.ts";
import { forecastsAtom } from "#/taste/index.ts";

import { heldAtom } from "./held.ts";

/** @hime5 shirushi-desktop.hold-to-mark.shortest-duration */
const SHORTEST = 1;

/** @hime5 shirushi-desktop.hold-to-mark.empty-words */
const EMPTY = "";

/**
 * @hime5 shirushi-desktop.hold-to-mark.release-atom
 * @internal
 */
export const releaseAtom = runtime.fn(
  Effect.fnUntraced(function* release(now: number) {
    const registry = yield* AtomRegistry.AtomRegistry;
    const held = yield* Effect.fromOption(registry.get(heldAtom));
    const opened = yield* Effect.fromOption(registry.get(openedAtom));
    registry.set(heldAtom, Option.none());
    const from = Math.min(held.from, now);
    const to = Math.max(held.from, now, from + SHORTEST);
    yield* posted(opened)({
      song: opened.media,
      from,
      to,
      verb: held.verb,
      aspects: [],
      words: EMPTY,
    });
    registry.refresh(marksAtom);
    registry.refresh(forecastsAtom);
  }),
);
