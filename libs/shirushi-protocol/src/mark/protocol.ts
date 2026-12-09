import { MediaSchema } from "@r_masseater/masseater-utils/desktop-shell/media-notes/protocol";
import { Schema } from "effect";

/** @hime5 shirushi-protocol.mark.verb */
export const VERB = {
  like: "like",
  dislike: "dislike",
} as const;

export const VerbSchema = Schema.Literals([VERB.like, VERB.dislike]).annotate({
  identifier: "Verb",
});

/** @hime5 shirushi-protocol.mark.aspect */
export const AspectSchema = Schema.Literals([
  "rhythm",
  "bass",
  "chords",
  "melody",
  "tone",
  "voice",
  "arrangement",
  "mix",
  "composition",
  "color",
  "light",
  "line",
  "texture",
  "motion",
  "cut",
]).annotate({ identifier: "Aspect" });

/** @hime5 shirushi-protocol.mark.input */
export const MarkInputSchema = Schema.Struct({
  song: MediaSchema,
  from: Schema.Finite,
  to: Schema.Finite,
  verb: VerbSchema,
  aspects: Schema.Array(AspectSchema),
  words: Schema.String,
}).annotate({ identifier: "MarkInput" });

/** @hime5 shirushi-protocol.mark.mark */
export const MarkSchema = Schema.Struct({
  id: Schema.String,
  ...MarkInputSchema.fields,
  at: Schema.Int,
}).annotate({ identifier: "Mark" });

export type Verb = typeof VerbSchema.Type;

export type Aspect = typeof AspectSchema.Type;

export type MarkInput = typeof MarkInputSchema.Type;

export type Mark = typeof MarkSchema.Type;
