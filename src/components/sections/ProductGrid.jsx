import { useEffect, useRef, useState } from "react";
import { products } from "../../data/products";

function getTagColor(tag) {
  if (tag === "New") return "#7B1D35";
  if (tag === "Limited") return "#4A6B8A";
  return "#2D3142";
}

function ProductCard({ product, index }) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 120);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [index]);

  const cardStyle = {
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(50px)",
    transition: "opacity 0.8s ease, transform 0.8s ease",
    cursor: "pointer",
  };

  const mainImgStyle = {
    transition: "opacity 0.6s ease, transform 0.8s ease",
    opacity: hovered ? 0 : 1,
    transform: hovered ? "scale(1.08)" : "scale(1)",
  };

  const hoverImgStyle = {
    transition: "opacity 0.6s ease, transform 0.8s ease",
    opacity: hovered ? 1 : 0,
    transform: hovered ? "scale(1.04)" : "scale(1.1)",
  };

  const quickAddStyle = {
    background: "rgba(250,248,246,0.95)",
    padding: "14px",
    transform: hovered ? "translateY(0)" : "translateY(100%)",
    transition: "transform 0.4s ease",
  };

  return (
    <div ref={cardRef} style={cardStyle}>
      <a href={"/product/" + product.id} style={{ textDecoration: "none" }}>
        <div
          className="relative overflow-hidden"
          style={{ aspectRatio: "3/4", background: "#F5F2EF" }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover"
            style={mainImgStyle}
          />
          <img
            src={product.imageHover}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover"
            style={hoverImgStyle}
          />

          {product.tag && (
            <div
              className="absolute top-4 left-4"
              style={{
                background: getTagColor(product.tag),
                color: "#FAF8F6",
                fontSize: "10px",
                letterSpacing: "0.15em",
                padding: "4px 10px",
                textTransform: "uppercase",
                fontFamily: "DM Sans, sans-serif",
              }}
            >
              {product.tag}
            </div>
          )}

          <div
            className="absolute bottom-0 left-0 right-0 flex items-center justify-center"
            style={quickAddStyle}
          >
            <button
              className="btn-primary w-full justify-center"
              style={{ padding: "10px 20px", fontSize: "10px" }}
              onClick={(e) => e.preventDefault()}
            >
              Quick Add
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-start justify-between gap-2">
          <div>
            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontSize: "14px",
                color: "#2D3142",
                fontWeight: 400,
              }}
            >
              {product.name}
            </p>
            <div className="flex gap-1 mt-1">
              {product.sizes.map((size) => (
                <span
                  key={size}
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.1em",
                    color: "#9A8F8F",
                    fontFamily: "DM Sans, sans-serif",
                  }}
                >
                  {size}
                </span>
              ))}
            </div>
          </div>
          <p
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "18px",
              color: "#7B1D35",
              fontWeight: 400,
              whiteSpace: "nowrap",
            }}
          >
            ${product.price}
          </p>
        </div>
      </a>
    </div>
  );
}

export default function ProductGrid() {
  const titleRef = useRef(null);
  const [titleVisible, setTitleVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTitleVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    if (titleRef.current) observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  const titleStyle = {
    opacity: titleVisible ? 1 : 0,
    transform: titleVisible ? "translateY(0)" : "translateY(30px)",
    transition: "opacity 0.8s ease, transform 0.8s ease",
  };

  const marqueeItems = [
    "New Arrivals 2026",
    "Rivlo Collection",
    "Spring Edition",
    "New Arrivals 2026",
    "Rivlo Collection",
    "Spring Edition",
    "New Arrivals 2026",
    "Rivlo Collection",
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div
        ref={titleRef}
        className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4"
        style={titleStyle}
      >
        <div>
          <p className="label-text mb-3">Featured Pieces</p>
          <h2 className="section-title">New Arrivals</h2>
        </div>
        <a
          href="/shop"
          className="label-text flex items-center gap-2 group"
          style={{ color: "#7B1D35" }}
        >
          View All
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
            {String.fromCharCode(8594)}
          </span>
        </a>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>

      <div
        className="mt-20 overflow-hidden border-t border-b py-4"
        style={{ borderColor: "#E2DBD5" }}
      >
        <div
          style={{
            display: "flex",
            gap: "3rem",
            animation: "marquee 20s linear infinite",
            width: "max-content",
          }}
        >
          {marqueeItems.map((item, i) => (
            <span
              key={i}
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "1.25rem",
                fontStyle: "italic",
                color: i % 2 === 0 ? "#7B1D35" : "#9A8F8F",
                whiteSpace: "nowrap",
                letterSpacing: "0.05em",
              }}
            >
              {item} {String.fromCharCode(8212)}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
