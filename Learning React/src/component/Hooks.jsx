import { useState, useCallback, useMemo, useEffect } from "react";

const Hooks = () => {
  const [first, setfirst] = useState(second);
  useMemo(() => first, [second]);
  useEffect(() => {
    first;

    return () => {
      second;
    };
  }, [third]);

  useCallback(() => {
    first;
  }, [second]);

  return <div>Hooks</div>;
};

export default Hooks;
