import { perMedia } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { Option } from "effect";
import type { Verb } from "shirushi-protocol";

export type Held = Readonly<{ verb: Verb; from: number }>;

/** @internal */
export const heldAtom = perMedia(Option.none<Held>());
