import { settled, settledAs } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import type { ApiFailed } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { Effect, Schema } from "effect";
import { ForecastSchema, PairSchema, StatementSchema } from "shirushi-protocol";
import type { Choice, Forecast, Judgement, Pair, Statement } from "shirushi-protocol";

import { commands } from "./generated/bindings.ts";

/** @internal */
export const fetchPairs: Effect.Effect<readonly Pair[], ApiFailed> = settledAs(
  Schema.decodeUnknownEffect(Schema.Array(PairSchema)),
)(() => commands.listPairs());

/** @internal */
export const answerPair =
  (choice: Choice) =>
  (id: string): Effect.Effect<void, ApiFailed> =>
    settled(() => commands.choosePair(id, choice)).pipe(Effect.asVoid);

/** @internal */
export const fetchStatements: Effect.Effect<readonly Statement[], ApiFailed> = settledAs(
  Schema.decodeUnknownEffect(Schema.Array(StatementSchema)),
)(() => commands.listStatements());

/** @internal */
export const judgeStatement =
  (judgement: Judgement) =>
  (id: string): Effect.Effect<void, ApiFailed> =>
    settled(() => commands.judgeStatement(id, judgement)).pipe(Effect.asVoid);

/** @internal */
export const fetchForecasts: Effect.Effect<readonly Forecast[], ApiFailed> = settledAs(
  Schema.decodeUnknownEffect(Schema.Array(ForecastSchema)),
)(() => commands.listForecasts());
