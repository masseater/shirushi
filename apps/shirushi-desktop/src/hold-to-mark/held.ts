import { perMedia } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { Option } from "effect";
import type { Verb } from "shirushi-protocol";

/** @hime5 shirushi-desktop.hold-to-mark.held-range */
export type Held = Readonly<{ verb: Verb; from: number }>;

/**
 * @hime5 shirushi-desktop.hold-to-mark.held-atom
 * @internal
 */
export const heldAtom = perMedia(Option.none<Held>());
