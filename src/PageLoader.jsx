import React, { useEffect, useState } from "react";
import { LOGO_SRC } from "./brand.js";

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFade(true), 1300);
    const t2 = setTimeout(() => setVisible(false), 1950);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`pageLoader ${fade ? "pageLoader--out" : ""}`} aria-live="polite" aria-busy="true">
      <div className="pageLoaderInner">
        <img src={LOGO_SRC} alt="" className="pageLoaderLogo" width={56} height={56} />
        <div className="pageLoaderRing" />
        <p className="pageLoaderBrand">StokBurada</p>
        <p className="pageLoaderSub">Yükleniyor...</p>
      </div>
    </div>
  );
}
