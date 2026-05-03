import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const elements = textRef.current?.querySelectorAll(".reveal");
    elements?.forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(40px)";
      el.style.transition =
        "opacity 0.9s ease " +
        i * 0.15 +
        "s, transform 0.9s ease " +
        i * 0.15 +
        "s";
      setTimeout(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 100);
    });

    const handleScroll = () => {
      if (!imageRef.current || !overlayRef.current) return;
      const scrollY = window.scrollY;
      const parallax = scrollY * 0.4;
      const maxOpacity = 0.7;
      const newOpacity = 0.3 + scrollY * 0.001;
      imageRef.current.style.transform =
        "scale(1.05) translateY(" + parallax + "px)";
      overlayRef.current.style.opacity = String(
        newOpacity > maxOpacity ? maxOpacity : newOpacity,
      );
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-screen min-h-[700px] overflow-hidden"
    >
      <style>{`
        @keyframes scrollLine {
          0%   { transform: translateY(-100%); opacity: 1; }
          100% { transform: translateY(300%);  opacity: 0; }
        }
        @keyframes rotateBadge {
          from { transform: rotate(0deg);   }
          to   { transform: rotate(360deg); }
        }
        .scroll-line {
          height: 40%;
          animation: scrollLine 1.8s ease-in-out infinite;
          background: white;
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
        }
        .rotate-badge {
          animation: rotateBadge 12s linear infinite;
        }
      `}</style>

      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          ref={imageRef}
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=80"
          alt="Hero"
          className="w-full h-full object-cover scale-105"
          style={{ willChange: "transform" }}
        />
      </div>

      {/* Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0"
        style={{ background: "rgba(45,49,66,0.4)" }}
      />

      {/* Content */}
      <div
        ref={textRef}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
      >
        <p
          className="reveal label-text text-white mb-6"
          style={{ opacity: 0.7 }}
        >
          New Collection — Spring 2026
        </p>

        <h1
          className="reveal font-display font-light text-white mb-6 leading-tight"
          style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}
        >
          Dress With
          <span className="block italic" style={{ color: "#F0D5A8" }}>
            Intention
          </span>
        </h1>

        <p
          className="reveal text-white text-sm md:text-base max-w-md mb-10 leading-relaxed font-light"
          style={{ opacity: 0.7 }}
        >
          Curated pieces for every body, every mood. Where feminine grace meets
          modern confidence.
        </p>

        <div className="reveal flex flex-col sm:flex-row gap-4">
          <a href="/shop" className="btn-primary">
            Shop Women
          </a>
          <a href="/shop" className="btn-secondary">
            Shop Men
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="reveal absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span
            className="label-text text-white"
            style={{ opacity: 0.5, fontSize: "10px" }}
          >
            Scroll
          </span>
          <div
            className="w-px h-12 relative overflow-hidden"
            style={{ background: "rgba(255,255,255,0.3)" }}
          >
            <div className="scroll-line" />
          </div>
        </div>
      </div>

      {/* Floating Badge */}
      <div
        className="rotate-badge absolute bottom-10 right-8 md:right-16 w-20 h-20 rounded-full flex items-center justify-center text-center"
        style={{
          border: "1px solid rgba(255,255,255,0.3)",
          backdropFilter: "blur(4px)",
          background: "rgba(255,255,255,0.08)",
        }}
      >
        <span
          className="text-white text-center uppercase leading-tight"
          style={{ fontSize: "9px", letterSpacing: "0.15em" }}
        >
          New
          <br />
          2026
        </span>
      </div>
    </section>
  );
}
