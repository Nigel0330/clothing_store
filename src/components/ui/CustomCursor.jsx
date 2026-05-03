import { useEffect, useRef, useState } from "react"

export default function CustomCursor() {
  const dotRef   = useRef(null)
  const ringRef  = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [hidden,  setHidden]  = useState(true)

  useEffect(() => {
    const dot  = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mouseX = 0
    let mouseY = 0
    let ringX  = 0
    let ringY  = 0
    let raf

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      setHidden(false)
      dot.style.transform = "translate(" + (mouseX - 4) + "px, " + (mouseY - 4) + "px)"
    }

    const onLeave  = () => setHidden(true)
    const onEnter  = () => setHidden(false)

    const animate = () => {
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12
      ring.style.transform = "translate(" + (ringX - 20) + "px, " + (ringY - 20) + "px)"
      raf = requestAnimationFrame(animate)
    }

    const onHoverIn = () => setHovered(true)
    const onHoverOut = () => setHovered(false)

    const interactives = document.querySelectorAll("a, button, [data-cursor]")
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", onHoverIn)
      el.addEventListener("mouseleave", onHoverOut)
    })

    document.addEventListener("mousemove",  onMove)
    document.addEventListener("mouseleave", onLeave)
    document.addEventListener("mouseenter", onEnter)
    raf = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener("mousemove",  onMove)
      document.removeEventListener("mouseleave", onLeave)
      document.removeEventListener("mouseenter", onEnter)
      cancelAnimationFrame(raf)
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", onHoverIn)
        el.removeEventListener("mouseleave", onHoverOut)
      })
    }
  }, [])

  return (
    <>
      <style>{`
        * { cursor: none !important; }
        @media (max-width: 768px) {
          * { cursor: auto !important; }
          .custom-cursor { display: none !important; }
        }
      `}</style>

      {/* Dot */}
      <div
        ref={dotRef}
        className="custom-cursor"
        style={{
          position:        "fixed",
          top:             0,
          left:            0,
          width:           "8px",
          height:          "8px",
          borderRadius:    "50%",
          background:      hovered ? "#7B1D35" : "#2D3142",
          zIndex:          9999,
          pointerEvents:   "none",
          transition:      "background 0.3s ease, transform 0.05s ease",
          opacity:         hidden ? 0 : 1,
          willChange:      "transform",
        }}
      />

      {/* Ring */}
      <div
        ref={ringRef}
        className="custom-cursor"
        style={{
          position:      "fixed",
          top:           0,
          left:          0,
          width:         hovered ? "50px" : "40px",
          height:        hovered ? "50px" : "40px",
          borderRadius:  "50%",
          border:        hovered ? "1.5px solid #7B1D35" : "1.5px solid #2D3142",
          zIndex:        9998,
          pointerEvents: "none",
          transition:    "width 0.3s ease, height 0.3s ease, border 0.3s ease, opacity 0.3s ease",
          opacity:       hidden ? 0 : 0.6,
          willChange:    "transform",
        }}
      />
    </>
  )
}
