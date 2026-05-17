import React from "react";
import { useCountUp } from "./hooks/useCountUp.js";

function formatTrInt(n) {
  return Math.floor(n).toLocaleString("tr-TR");
}

export function QuickStatValue({ end, suffix = "" }) {
  const [v, ref] = useCountUp(end, { duration: 1600 });
  return (
    <strong ref={ref}>
      {formatTrInt(v)}
      {suffix}
    </strong>
  );
}

export function QuickStatPercent({ end }) {
  const [v, ref] = useCountUp(end, { duration: 1600, decimals: 1 });
  return <strong ref={ref}>{v.toFixed(1)}%</strong>;
}

export function GlassStatValue({ type, end, suffix = "", decimals: decimalsProp = 0 }) {
  const [v, ref] = useCountUp(end, { duration: 2200, decimals: decimalsProp });

  if (type === "intPlus") {
    return (
      <div className="value" ref={ref}>
        {formatTrInt(v)}
        {suffix}
      </div>
    );
  }
  if (type === "percent") {
    const d = decimalsProp > 0 ? decimalsProp : 1;
    return (
      <div className="value" ref={ref}>
        {v.toFixed(d)}%
      </div>
    );
  }
  if (type === "suffixBit") {
    return (
      <div className="value" ref={ref}>
        {Math.floor(v)}
        {suffix}
      </div>
    );
  }
  if (type === "rating") {
    const d = decimalsProp > 0 ? decimalsProp : 1;
    return (
      <div className="value" ref={ref}>
        {v.toFixed(d)}
        {suffix}
      </div>
    );
  }
  return null;
}

export function GlassStatStatic({ children }) {
  return <div className="value glassStatStatic">{children}</div>;
}
