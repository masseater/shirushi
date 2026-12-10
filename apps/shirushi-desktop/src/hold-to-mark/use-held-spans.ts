import { useAtomValue } from "@effect/atom-react";
import { usePosition } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import type { Span } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { Array as Arr, Option } from "effect";

import { verbTone } from "#/config/index.ts";

import { heldAtom } from "./held.ts";

/** @hime5 shirushi-desktop.hold-to-mark.span-key */
const KEY = "held";

export const useHeldSpans = (): readonly Span[] => {
  const held = useAtomValue(heldAtom);
  const { current } = usePosition();
  return Option.match(held, {
    onNone: Arr.empty,
    onSome: ({ verb, from }) => [
      {
        key: KEY,
        from: Math.min(from, current),
        to: Math.max(from, current),
        tone: verbTone(verb),
      },
    ],
  });
};
