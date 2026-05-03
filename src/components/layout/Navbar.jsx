import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import useCartStore from "../../store/cartStore";

const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Collection", href: "/collection" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [badgePop, setBadgePop] = useState(false);
  const { openCart, getCount } = useCartStore();
  const cartCount = getCount();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (cartCount > 0) {
      const t1 = setTimeout(() => setBadgePop(true), 0);
      const t2 = setTimeout(() => setBadgePop(false), 400);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [cartCount]);

  const navBg = scrolled ? "rgba(255,255,255,0.97)" : "rgba(250,248,246,0.85)";

  const navBorder = scrolled ? "1px solid #E2DBD5" : "1px solid transparent";
  const navPadding = scrolled ? "1rem 0" : "1.5rem 0";
  const navShadow = scrolled ? "0 2px 20px rgba(0,0,0,0.06)" : "none";

  return (
    <>
      <style>{`
        @keyframes badgePop {
          0%   { transform: scale(1);    }
          50%  { transform: scale(1.5);  }
          100% { transform: scale(1);    }
        }
        .badge-pop {
          animation: badgePop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
      `}</style>

      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: navBg,
          borderBottom: navBorder,
          padding: navPadding,
          boxShadow: navShadow,
          backdropFilter: "blur(8px)",
          transition: "all 0.5s ease",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "1.5rem",
              letterSpacing: "0.2em",
              color: "#2D3142",
              textDecoration: "none",
              transition: "color 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#7B1D35";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#2D3142";
            }}
          >
            RIVLO
          </Link>

          {/* Desktop Nav Links */}
          <ul
            className="hidden md:flex items-center gap-10"
            style={{ listStyle: "none", margin: 0, padding: 0 }}
          >
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.href}
                  style={{
                    fontFamily: "DM Sans, sans-serif",
                    fontSize: "11px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "#9A8F8F",
                    textDecoration: "none",
                    transition: "color 0.3s ease",
                    position: "relative",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#2D3142";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#9A8F8F";
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right Icons */}
          <div className="flex items-center gap-6">
            {/* Search */}
            <button
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#9A8F8F",
                transition: "color 0.3s ease",
                padding: 0,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#2D3142";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#9A8F8F";
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>

            {/* Cart */}
            <button
              onClick={openCart}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#9A8F8F",
                transition: "color 0.3s ease",
                padding: 0,
                position: "relative",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#2D3142";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#9A8F8F";
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {cartCount > 0 && (
                <span
                  className={badgePop ? "badge-pop" : ""}
                  style={{
                    position: "absolute",
                    top: "-8px",
                    right: "-8px",
                    background: "#7B1D35",
                    color: "white",
                    fontSize: "9px",
                    fontFamily: "DM Sans, sans-serif",
                    fontWeight: 500,
                    width: "16px",
                    height: "16px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Toggle */}
            <button
              className="md:hidden"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#9A8F8F",
                padding: 0,
                display: "flex",
                flexDirection: "column",
                gap: "5px",
              }}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span
                style={{
                  display: "block",
                  width: "20px",
                  height: "1px",
                  background: "currentColor",
                  transition: "all 0.3s ease",
                  transform: menuOpen
                    ? "rotate(45deg) translateY(6px)"
                    : "none",
                }}
              />
              <span
                style={{
                  display: "block",
                  width: "20px",
                  height: "1px",
                  background: "currentColor",
                  transition: "all 0.3s ease",
                  opacity: menuOpen ? 0 : 1,
                }}
              />
              <span
                style={{
                  display: "block",
                  width: "20px",
                  height: "1px",
                  background: "currentColor",
                  transition: "all 0.3s ease",
                  transform: menuOpen
                    ? "rotate(-45deg) translateY(-6px)"
                    : "none",
                }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 40,
          background: "#FAF8F6",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "2.5rem",
          transition: "opacity 0.5s ease, pointer-events 0s",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
        }}
      >
        {navLinks.map((link, i) => (
          <Link
            key={link.label}
            to={link.href}
            onClick={() => setMenuOpen(false)}
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "2.5rem",
              color: "#2D3142",
              textDecoration: "none",
              transition: "color 0.3s ease " + i * 0.08 + "s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#7B1D35";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#2D3142";
            }}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </>
  );
}
