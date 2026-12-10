import type { Player } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { Option } from "effect";
import { Atom } from "effect/reactivity";
import type { Clip } from "shirushi-protocol";

/** @hime5 shirushi-desktop.choose-pair.pending-clip */
export type Pending = Readonly<{ clip: Clip; before: Option.Option<Player> }>;

/**
 * @hime5 shirushi-desktop.choose-pair.pending-atom
 * @internal
 */
export const pendingAtom = Atom.make(Option.none<Pending>()).pipe(Atom.keepAlive);
