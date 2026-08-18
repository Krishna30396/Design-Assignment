import { useEffect, useRef, useState } from "react";

/** Scales the fixed 1440x900 stage to fit whatever viewport it's shown in,
 * without changing the authored geometry the spec calls for. */
export default function useStageScale(padding = 64) {
  const wrapRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth - padding;
      const h = el.clientHeight - padding;
      const s = Math.min(1, w / 1440, h / 900);
      setScale(Number.isFinite(s) && s > 0 ? s : 1);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [padding]);

  return { wrapRef, scale };
}
