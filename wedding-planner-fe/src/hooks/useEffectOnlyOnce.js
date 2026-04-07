import { useEffect, useRef } from "react";

export default function useEffectOnlyOnce(effect, dependencies, condition = () => {}) {
  const effectHasBeenCalled = useRef(false);

  useEffect(() => {
    if (effectHasBeenCalled.current) {
      return;
    }

    if (condition(dependencies)) {
      effect();
      effectHasBeenCalled.current = true;
    }
    // we don't care effect and condition functions changes for this special hook
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dependencies]);
}
