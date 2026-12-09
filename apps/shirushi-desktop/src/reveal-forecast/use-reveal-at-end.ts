import { useAtomSet } from "@effect/atom-react";
import { usePosition } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { useEffect } from "react";

import { revealedAtom } from "./revealed.ts";

/** @hime5 shirushi-desktop.reveal-forecast.near-end-seconds */
const NEAR_END = 1;

/** @hime5 shirushi-desktop.reveal-forecast.zero-duration */
const NONE = 0;

export const useRevealAtEnd = (): void => {
  const { current, duration } = usePosition();
  const reveal = useAtomSet(revealedAtom);
  const ended = duration > NONE && current >= duration - NEAR_END;
  useEffect(() => {
    if (ended) {
      reveal(true);
    }
  }, [ended, reveal]);
};
