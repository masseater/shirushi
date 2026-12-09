import { MediaStage, usePlayer } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import type { Span } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import type { Media } from "@r_masseater/masseater-utils/desktop-shell/media-notes/protocol";
import { Array as Arr, Option, pipe } from "effect";
import { useMemo } from "react";
import type { ReactNode } from "react";
import type { Mark } from "shirushi-protocol";

import { usePendingClip } from "#/choose-pair/index.ts";
import { verbTone } from "#/config/index.ts";
import { HOLD_HINTS, useHeldSpans, useHoldKeys } from "#/hold-to-mark/index.ts";
import { useMarks } from "#/mark/index.ts";
import { useForecastSpans, useRevealAtEnd } from "#/reveal-forecast/index.ts";

const spanOf = (mark: Mark): Span => ({
  key: mark.id,
  from: mark.from,
  to: mark.to,
  tone: verbTone(mark.verb),
});

export const SongStage = ({ media }: Readonly<{ media: Media }>): ReactNode => {
  useHoldKeys(usePlayer());
  usePendingClip();
  useRevealAtEnd();
  const marks = pipe(useMarks(Option.some(media)), Arr.map(spanOf));
  const held = useHeldSpans();
  const guesses = useForecastSpans(media);
  const spans = useMemo(() => [...guesses, ...marks, ...held], [guesses, marks, held]);
  return <MediaStage media={media} spans={spans} hints={HOLD_HINTS} />;
};
