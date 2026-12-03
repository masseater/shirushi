import { useAtomValue } from "@effect/atom-react";
import type { Span } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import type { Media } from "@r_masseater/masseater-utils/desktop-shell/media-notes/protocol";
import { Array as Arr, pipe } from "effect";
import type { Forecast } from "shirushi-protocol";

import { useForecasts } from "#/entities/taste/index.ts";
import { GUESS_TONES } from "#/shared/config/index.ts";

import { revealedAtom } from "./revealed.ts";

const spanOf = ({ prediction }: Forecast): Span => ({
  key: prediction.id,
  from: prediction.from,
  to: prediction.to,
  tone: GUESS_TONES[prediction.verb],
});

export const useForecastSpans = (media: Media): readonly Span[] => {
  const revealed = useAtomValue(revealedAtom);
  const forecasts = useForecasts(media);
  if (!revealed) {
    return Arr.empty();
  }
  return pipe(forecasts, Arr.map(spanOf));
};
