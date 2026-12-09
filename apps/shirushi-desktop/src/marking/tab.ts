import { Atom } from "effect/reactivity";

/** @hime5 shirushi-desktop.marking.tab-id */
export type TabId = "marks" | "pairs" | "statements";

/**
 * @hime5 shirushi-desktop.marking.tab-atom
 * @internal
 */
export const tabAtom = Atom.make<TabId>("marks").pipe(Atom.keepAlive);
