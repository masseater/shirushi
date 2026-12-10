import { useAtomValue } from "@effect/atom-react";
import { keyOf, runtime } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import type { Media } from "@r_masseater/masseater-utils/desktop-shell/media-notes/protocol";
import { Array as Arr, pipe } from "effect";
import { AsyncResult } from "effect/reactivity";
import type { Forecast, Pair, Statement } from "shirushi-protocol";

import { fetchForecasts, fetchPairs, fetchStatements } from "#/api/index.ts";

/**
 * @hime5 shirushi-desktop.taste.pairs-atom
 * @internal
 */
export const pairsAtom = runtime.atom(fetchPairs);

/**
 * @hime5 shirushi-desktop.taste.statements-atom
 * @internal
 */
export const statementsAtom = runtime.atom(fetchStatements);

/**
 * @hime5 shirushi-desktop.taste.forecasts-atom
 * @internal
 */
export const forecastsAtom = runtime.atom(fetchForecasts);

export const usePairs = (): readonly Pair[] =>
  AsyncResult.getOrElse(useAtomValue(pairsAtom), Arr.empty);

export const useStatements = (): readonly Statement[] =>
  AsyncResult.getOrElse(useAtomValue(statementsAtom), Arr.empty);

const ofMedia =
  ({ source }: Media) =>
  ({ prediction }: Forecast): boolean =>
    keyOf(prediction.media.source) === keyOf(source);

export const useForecasts = (media: Media): readonly Forecast[] =>
  pipe(AsyncResult.getOrElse(useAtomValue(forecastsAtom), Arr.empty), Arr.filter(ofMedia(media)));
