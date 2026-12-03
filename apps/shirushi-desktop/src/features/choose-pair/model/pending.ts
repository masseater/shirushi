import type { Player } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { Option } from "effect";
import { Atom } from "effect/reactivity";
import type { Clip } from "shirushi-protocol";

export type Pending = Readonly<{ clip: Clip; before: Option.Option<Player> }>;

/** @internal */
export const pendingAtom = Atom.make(Option.none<Pending>()).pipe(Atom.keepAlive);
