import { runtime } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import { Effect } from "effect";
import { AtomRegistry } from "effect/reactivity";

import { deleteMark } from "#/api/index.ts";

import { marksAtom } from "./marks.ts";

/**
 * @hime5 shirushi-desktop.mark.remove-atom
 * @internal
 */
export const removeAtom = runtime.fn((id: string) =>
  deleteMark(id).pipe(
    Effect.andThen(AtomRegistry.AtomRegistry),
    Effect.flatMap((registry) =>
      Effect.sync(() => {
        registry.refresh(marksAtom);
      }),
    ),
  ),
);
