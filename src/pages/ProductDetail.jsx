import { useState, useEffect, useRef } from "react"
import { useParams } from "react-router-dom"
import { products } from "../data/products"
import Navbar from "../components/layout/Navbar"
import Footer from "../components/layout/Footer"
import useCartStore from "../store/cartStore"

function SizeButton({ size, selected, onClick }) {
  const base = {
    padding:       "10px 16px",
    border:        "1px solid",
    fontFamily:    "DM Sans, sans-serif",
    fontSize:      "11px",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    cursor:        "pointer",
    transition:    "all 0.3s ease",
    background:    "transparent",
  }

  if (selected) {
    return (
      <button onClick={onClick} style={{ ...base, borderColor: "#7B1D35", backgroundColor: "#7B1D35", color: "#FAF8F6", transform: "scale(1.05)" }}>
        {size}
      </button>
    )
  }

  return (
    <button
      onClick={onClick}
      style={{ ...base, borderColor: "#E2DBD5", color: "#2D3142" }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#9A8F8F" }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#E2DBD5" }}
    >
      {size}
    </button>
  )
}

export default function ProductDetail() {
  const { id }                        = useParams()
  const product                       = products.find((p) => String(p.id) === String(id)) || products[0]
  const { addItem }                   = useCartStore()
  const [selectedSize, setSelectedSize] = useState("")
  const [activeImage,  setActiveImage]  = useState(0)
  const [added,        setAdded]        = useState(false)
  const [visible,      setVisible]      = useState(false)
  const [sizeError,    setSizeError]    = useState(false)
  const imageRef                        = useRef(null)
  const images                          = [product.image, product.imageHover]

  useEffect(() => {
    setTimeout(() => setVisible(true), 100)
    window.scrollTo(0, 0)
    setSelectedSize("")
    setActiveImage(0)
  }, [id])

  useEffect(() => {
    const handleScroll = () => {
      if (!imageRef.current) return
      const rect  = imageRef.current.getBoundingClientRect()
      const ratio = 1 - rect.top / window.innerHeight
      const scale = 1 + Math.min(Math.max(ratio * 0.04, 0), 0.06)
      imageRef.current.style.transform = "scale(" + scale + ")"
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  function handleAddToCart() {
    if (!selectedSize) {
      setSizeError(true)
      setTimeout(() => setSizeError(false), 2000)
      return
    }
    addItem(product, selectedSize)
    setAdded(true)
    setTimeout(() => setAdded(false), 2500)
  }

  const contentStyle = {
    opacity:    visible ? 1 : 0,
    transform:  visible ? "translateY(0)" : "translateY(30px)",
    transition: "opacity 0.8s ease, transform 0.8s ease",
  }

  function getTagBg(tag) {
    if (tag === "New")     return "#7B1D35"
    if (tag === "Limited") return "#4A6B8A"
    return "#2D3142"
  }

  return (
    <>
      <Navbar />
      <main style={{ backgroundColor: "#FAF8F6", paddingTop: "100px" }}>

        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Left — Image Gallery */}
            <div style={contentStyle}>
              <div className="flex gap-4">

                {/* Thumbnails */}
                <div className="flex flex-col gap-3">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      style={{
                        width:      "72px",
                        height:     "90px",
                        border:     activeImage === i ? "2px solid #7B1D35" : "2px solid #E2DBD5",
                        padding:    0,
                        cursor:     "pointer",
                        overflow:   "hidden",
                        transition: "border 0.3s ease",
                        flexShrink: 0,
                        background: "none",
                      }}
                    >
                      <img src={img} alt={"view " + i} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </button>
                  ))}
                </div>

                {/* Main Image */}
                <div className="flex-1 relative overflow-hidden" style={{ aspectRatio: "3/4", background: "#F5F2EF" }}>
                  <img
                    ref={imageRef}
                    src={images[activeImage]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    style={{ transition: "transform 0.6s ease" }}
                  />
                  {product.tag && (
                    <div style={{
                      position:      "absolute",
                      top:           "1rem",
                      left:          "1rem",
                      background:    getTagBg(product.tag),
                      color:         "#FAF8F6",
                      fontSize:      "10px",
                      letterSpacing: "0.15em",
                      padding:       "4px 12px",
                      textTransform: "uppercase",
                      fontFamily:    "DM Sans, sans-serif",
                    }}>
                      {product.tag}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right — Product Info */}
            <div style={{ ...contentStyle, transitionDelay: "0.2s" }}>

              {/* Breadcrumb */}
              <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#9A8F8F", marginBottom: "1.5rem" }}>
                Shop {String.fromCharCode(8250)} {product.category} {String.fromCharCode(8250)} {product.name}
              </p>

              {/* Name */}
              <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300, color: "#2D3142", lineHeight: 1.1, marginBottom: "1rem" }}>
                {product.name}
              </h1>

              {/* Price */}
              <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.75rem", color: "#7B1D35", marginBottom: "2rem" }}>
                ${product.price}
              </p>

              <div style={{ height: "1px", background: "#E2DBD5", marginBottom: "2rem" }} />

              {/* Size Selector */}
              <div style={{ marginBottom: "2rem" }}>
                <div className="flex items-center justify-between mb-3">
                  <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: sizeError ? "#7B1D35" : "#2D3142" }}>
                    {sizeError ? "Please select a size" : "Size" + (selectedSize ? " — " + selectedSize : "")}
                  </p>
                  <a href="#" style={{ fontFamily: "DM Sans, sans-serif", fontSize: "11px", color: "#9A8F8F", textDecoration: "underline" }}>
                    Size Guide
                  </a>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <SizeButton key={size} size={size} selected={selectedSize === size} onClick={() => { setSelectedSize(size); setSizeError(false) }} />
                  ))}
                </div>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                style={{
                  width:         "100%",
                  padding:       "18px",
                  background:    added ? "#2D3142" : "#7B1D35",
                  color:         "#F0D5A8",
                  border:        "none",
                  fontFamily:    "DM Sans, sans-serif",
                  fontSize:      "12px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  cursor:        "pointer",
                  transition:    "all 0.4s ease",
                  marginBottom:  "1rem",
                  transform:     added ? "scale(0.98)" : "scale(1)",
                }}
              >
                {added ? "Added to Cart " + String.fromCharCode(10003) : "Add to Cart"}
              </button>

              {/* Wishlist */}
              <button style={{
                width:         "100%",
                padding:       "16px",
                border:        "1px solid #E2DBD5",
                background:    "transparent",
                fontFamily:    "DM Sans, sans-serif",
                fontSize:      "12px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color:         "#2D3142",
                cursor:        "pointer",
                transition:    "all 0.3s ease",
                marginBottom:  "2rem",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#F5F2EF" }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent" }}
              >
                Save to Wishlist
              </button>

              <div style={{ height: "1px", background: "#E2DBD5", marginBottom: "2rem" }} />

              {/* Product Details */}
              <div style={{ marginBottom: "1.5rem" }}>
                <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#2D3142", marginBottom: "1rem" }}>
                  Product Details
                </p>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  {["Premium quality fabric", "Ethically sourced materials", "Hand-finished details", "Dry clean recommended"].map((detail) => (
                    <li key={detail} style={{ fontFamily: "DM Sans, sans-serif", fontSize: "13px", color: "#9A8F8F", padding: "6px 0", borderBottom: "1px solid #F5F2EF", display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ color: "#7B1D35", fontSize: "8px" }}>&#9632;</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Shipping Info */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Free Shipping", sub: "Orders over $150" },
                  { label: "Free Returns",  sub: "Within 30 days"  },
                ].map((item) => (
                  <div key={item.label} style={{ padding: "1rem", background: "#F5F2EF", textAlign: "center" }}>
                    <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: "#2D3142", marginBottom: "4px" }}>
                      {item.label}
                    </p>
                    <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "11px", color: "#9A8F8F" }}>
                      {item.sub}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>

        {/* Related Products */}
        <div style={{ backgroundColor: "#F5F2EF", padding: "5rem 0" }}>
          <div className="max-w-7xl mx-auto px-6">
            <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "11px", letterSpacing: "0.25em", textTransform: "uppercase", color: "#9A8F8F", marginBottom: "12px" }}>
              You May Also Like
            </p>
            <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "2.5rem", fontWeight: 300, color: "#2D3142", marginBottom: "3rem" }}>
              Related Pieces
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {products.filter((p) => p.id !== product.id).slice(0, 4).map((p) => (
                <a key={p.id} href={"/product/" + p.id} style={{ textDecoration: "none" }}>
                  <div className="relative overflow-hidden" style={{ aspectRatio: "3/4", background: "#FAF8F6" }}>
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover"
                      style={{ transition: "transform 0.6s ease" }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.05)" }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)" }}
                    />
                  </div>
                  <div className="mt-3">
                    <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "13px", color: "#2D3142" }}>{p.name}</p>
                    <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.1rem", color: "#7B1D35" }}>${p.price}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

      </main>
      <Footer />
    </>
  )
}
