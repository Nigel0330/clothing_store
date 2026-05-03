import { useEffect, useRef, useState } from "react";
import { categories } from "../../data/products";

function getCardStyle(visible) {
  if (visible) {
    return {
      opacity: 1,
      transform: "translateY(0)",
      transition: "opacity 0.9s ease, transform 0.9s ease",
    };
  }
  return {
    opacity: 0,
    transform: "translateY(60px)",
    transition: "opacity 0.9s ease, transform 0.9s ease",
  };
}

function getTitleStyle(visible) {
  if (visible) {
    return {
      opacity: 1,
      transform: "translateY(0)",
      transition: "opacity 0.8s ease, transform 0.8s ease",
    };
  }
  return {
    opacity: 0,
    transform: "translateY(30px)",
    transition: "opacity 0.8s ease, transform 0.8s ease",
  };
}

function getOverlayBg(hovered) {
  if (hovered) {
    return "linear-gradient(to top, rgba(123,29,53,0.7) 0%, rgba(45,49,66,0.2) 100%)";
  }
  return "linear-gradient(to top, rgba(45,49,66,0.6) 0%, rgba(45,49,66,0.1) 100%)";
}

function CategoryCard({ category, index }) {
  const cardRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 150);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [index]);

  let imgScale = "scale(1)";
  let labelShift = "translateY(0)";
  let arrowShift = "translateX(0)";
  let arrowOpacity = 0;

  if (hovered) {
    imgScale = "scale(1.08)";
    labelShift = "translateY(-8px)";
    arrowShift = "translateX(6px)";
    arrowOpacity = 1;
  }

  const arrow = String.fromCharCode(8594);

  return (
    <div ref={cardRef} style={getCardStyle(visible)}>
      <a
        href={"/shop/" + category.slug}
        className="block relative overflow-hidden cursor-pointer"
        style={{ aspectRatio: "2/3", background: "#F5F2EF" }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover"
          style={{ transition: "transform 0.8s ease", transform: imgScale }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            transition: "background 0.5s ease",
            background: getOverlayBg(hovered),
          }}
        />

        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "2rem",
            transition: "transform 0.4s ease",
            transform: labelShift,
          }}
        >
          <p
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontSize: "10px",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "rgba(240,213,168,0.8)",
              marginBottom: "6px",
            }}
          >
            Explore
          </p>
          <h3
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "2rem",
              fontWeight: 300,
              color: "#FAF8F6",
              lineHeight: 1.1,
            }}
          >
            {category.name}
            <span
              style={{
                display: "inline-block",
                marginLeft: "8px",
                transition: "transform 0.3s ease, opacity 0.3s ease",
                transform: arrowShift,
                opacity: arrowOpacity,
              }}
            >
              {arrow}
            </span>
          </h3>
        </div>
      </a>
    </div>
  );
}

export default function Categories() {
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

  const stats = [
    { number: "200+", label: "Products" },
    { number: "12", label: "Collections" },
    { number: "Free", label: "Shipping Over $150" },
    { number: "30", label: "Day Returns" },
  ];

  const arrow = String.fromCharCode(8594);

  return (
    <section style={{ backgroundColor: "#2D3142", padding: "6rem 0" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={titleRef}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4"
          style={getTitleStyle(titleVisible)}
        >
          <div>
            <p
              style={{
                fontFamily: "DM Sans, sans-serif",
                fontSize: "11px",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "#9A8F8F",
                marginBottom: "12px",
              }}
            >
              Browse by Category
            </p>
            <h2
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(2.5rem, 5vw, 3.75rem)",
                fontWeight: 300,
                color: "#FAF8F6",
                lineHeight: 1.2,
              }}
            >
              Shop the Collection
            </h2>
          </div>
          <a
            href="/shop"
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontSize: "11px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#F0D5A8",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            All Categories {arrow}
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>

        <div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "3rem",
          }}
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <p
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "2rem",
                  fontWeight: 300,
                  color: "#F0D5A8",
                }}
              >
                {stat.number}
              </p>
              <p
                style={{
                  fontFamily: "DM Sans, sans-serif",
                  fontSize: "11px",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#9A8F8F",
                  marginTop: "4px",
                }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
