import type { ApiFailed } from "@r_masseater/masseater-utils/desktop-shell/media-notes";
import type { Opened } from "@r_masseater/masseater-utils/desktop-shell/media-notes/protocol";
import { Effect } from "effect";
import type { MarkInput } from "shirushi-protocol";

import { postMark } from "#/shared/api/index.ts";
import { stillOf } from "#/shared/lib/index.ts";

/** @internal */
export const posted =
  (opened: Opened) =>
  (input: MarkInput): Effect.Effect<void, ApiFailed> =>
    stillOf(input)(opened).pipe(Effect.flatMap((still) => postMark(still)(input)));
