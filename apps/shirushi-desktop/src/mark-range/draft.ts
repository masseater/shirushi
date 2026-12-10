import { Atom } from "effect/reactivity";
import type { Aspect, Verb } from "shirushi-protocol";

/**
 * @hime5 shirushi-desktop.mark-range.verb-atom
 * @internal
 */
export const verbAtom = Atom.make<Verb>("like").pipe(Atom.keepAlive);

/**
 * @hime5 shirushi-desktop.mark-range.aspects-atom
 * @internal
 */
export const aspectsAtom = Atom.make<readonly Aspect[]>([]).pipe(Atom.keepAlive);

/**
 * @hime5 shirushi-desktop.mark-range.words-atom
 * @internal
 */
export const wordsAtom = Atom.make("").pipe(Atom.keepAlive);
