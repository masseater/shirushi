import { useAtom } from "@effect/atom-react";
import { Array as Arr, pipe } from "effect";
import { useCallback } from "react";
import type { ReactNode } from "react";
import type { Aspect } from "shirushi-protocol";

import { ASPECT_LABELS, PICTURE_ASPECTS, SOUND_ASPECTS } from "#/config/index.ts";
import { TOGGLE } from "#/ui/index.ts";

import { aspectsAtom } from "./draft.ts";

const toggled = (aspects: readonly Aspect[], aspect: Aspect): readonly Aspect[] =>
  pipe(
    [...SOUND_ASPECTS, ...PICTURE_ASPECTS],
    Arr.filter((each) => (each === aspect) !== Arr.contains(aspects, each)),
  );

export const AspectChip = ({ aspect }: Readonly<{ aspect: Aspect }>): ReactNode => {
  const [aspects, setAspects] = useAtom(aspectsAtom);
  const toggle = useCallback(() => {
    setAspects((now) => toggled(now, aspect));
  }, [setAspects, aspect]);
  return (
    <button
      type="button"
      aria-pressed={Arr.contains(aspects, aspect)}
      className={TOGGLE}
      onClick={toggle}
    >
      {ASPECT_LABELS[aspect]}
    </button>
  );
};
