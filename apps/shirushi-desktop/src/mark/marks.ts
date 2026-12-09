import { useAtomValue } from "@effect/atom-react";
import { keyOf, runtime } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import type { Media } from "@r_masseater/masseater-utils/desktop-shell/media-notes/protocol";
import { Array as Arr, Option, pipe } from "effect";
import { AsyncResult } from "effect/reactivity";
import type { Mark } from "shirushi-protocol";

import { fetchMarks } from "#/api/index.ts";

/**
 * @hime5 shirushi-desktop.mark.marks-atom
 * @internal
 */
export const marksAtom = runtime.atom(fetchMarks);

const ofMedia =
  (media: Option.Option<Media>) =>
  (mark: Mark): boolean =>
    Option.match(media, {
      onNone: () => true,
      onSome: ({ source }) => keyOf(source) === keyOf(mark.song.source),
    });

export const useMarks = (media: Option.Option<Media>): readonly Mark[] =>
  pipe(AsyncResult.getOrElse(useAtomValue(marksAtom), Arr.empty), Arr.filter(ofMedia(media)));
