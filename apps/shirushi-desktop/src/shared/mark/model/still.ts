import { useAtomValue } from "@effect/atom-react";
import { runtime } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import type { ApiFailed } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { Option } from "effect";
import { AsyncResult, Atom } from "effect/reactivity";

import { fetchStill } from "#/shared/api/index.ts";

const stillOf = (
  id: string,
): Atom.Atom<AsyncResult.AsyncResult<Option.Option<string>, ApiFailed>> =>
  runtime.atom(fetchStill(id));

const stillAtom = Atom.family(stillOf);

export const useStill = (id: string): Option.Option<string> => {
  const still = useAtomValue(stillAtom(id));
  return still.pipe(AsyncResult.value, Option.flatten);
};
