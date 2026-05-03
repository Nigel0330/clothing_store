import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export default function PageTransition({ children }) {
  const location = useLocation();
  const wrapperRef = useRef(null);
  const curtainRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const curtain = curtainRef.current;
    if (!wrapper || !curtain) return;

    // Always make content visible first
    wrapper.style.opacity = "1";
    wrapper.style.transform = "translateY(0)";

    // Curtain animation
    curtain.style.transition = "none";
    curtain.style.transform = "scaleY(1)";
    curtain.style.transformOrigin = "top";
    curtain.style.pointerEvents = "none";

    const t1 = setTimeout(() => {
      curtain.style.transition =
        "transform 0.6s cubic-bezier(0.76, 0, 0.24, 1)";
      curtain.style.transformOrigin = "bottom";
      curtain.style.transform = "scaleY(0)";
    }, 50);

    return () => clearTimeout(t1);
  }, [location.pathname]);

  return (
    <>
      {/* Curtain overlay */}
      <div
        ref={curtainRef}
        style={{
          position: "fixed",
          inset: 0,
          background: "#2D3142",
          zIndex: 200,
          transform: "scaleY(0)",
          transformOrigin: "bottom",
          pointerEvents: "none",
        }}
      />

      {/* Page content — always visible */}
      <div ref={wrapperRef}>{children}</div>
    </>
  );
}
