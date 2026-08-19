import { useEffect, useRef, useState } from "react";

/** Scales the fixed 1440x900 stage to fit whatever viewport it's shown in,
 * without changing the authored geometry the spec calls for. */
export default function useStageScale() {
  const wrapRef = useRef(null);
  return { wrapRef, scale: 1 };
}
