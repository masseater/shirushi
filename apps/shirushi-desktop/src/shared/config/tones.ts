import type { Tone } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import type { Verb } from "shirushi-protocol";

export const VERB_TONES: Readonly<Record<Verb, Tone>> = { like: "plain", dislike: "warn" };

export const GUESS_TONES: Readonly<Record<Verb, Tone>> = { like: "guess", dislike: "guess-warn" };
