import type { Tone } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { VERB } from "shirushi-protocol";
import type { Verb } from "shirushi-protocol";

export const verbTone = (verb: Verb): Tone => {
  if (verb === VERB.like) {
    return "plain";
  }
  return "warn";
};

export const guessTone = (verb: Verb): Tone => {
  if (verb === VERB.like) {
    return "guess";
  }
  return "guess-warn";
};
