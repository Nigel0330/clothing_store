import useCartStore from "../../store/cartStore"

function CartItem({ item }) {
  const { removeItem, updateQuantity } = useCartStore()

  return (
    <div style={{
      display:      "flex",
      gap:          "1rem",
      padding:      "1.25rem 0",
      borderBottom: "1px solid #E2DBD5",
    }}>
      {/* Image */}
      <div style={{ width: "80px", height: "100px", flexShrink: 0, background: "#F5F2EF", overflow: "hidden" }}>
        <img
          src={item.image}
          alt={item.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Info */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "13px", color: "#2D3142", marginBottom: "4px" }}>
            {item.name}
          </p>
          <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "11px", color: "#9A8F8F", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            Size: {item.size}
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Quantity Controls */}
          <div style={{ display: "flex", alignItems: "center", border: "1px solid #E2DBD5", gap: 0 }}>
            <button
              onClick={() => updateQuantity(item.key, item.quantity - 1)}
              style={{
                width:      "28px",
                height:     "28px",
                background: "none",
                border:     "none",
                cursor:     "pointer",
                fontFamily: "DM Sans, sans-serif",
                fontSize:   "14px",
                color:      "#2D3142",
                display:    "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {String.fromCharCode(8722)}
            </button>
            <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: "12px", color: "#2D3142", padding: "0 8px" }}>
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.key, item.quantity + 1)}
              style={{
                width:      "28px",
                height:     "28px",
                background: "none",
                border:     "none",
                cursor:     "pointer",
                fontFamily: "DM Sans, sans-serif",
                fontSize:   "14px",
                color:      "#2D3142",
                display:    "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              +
            </button>
          </div>

          {/* Price */}
          <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.1rem", color: "#7B1D35" }}>
            ${item.price * item.quantity}
          </p>
        </div>
      </div>

      {/* Remove */}
      <button
        onClick={() => removeItem(item.key)}
        style={{
          background: "none",
          border:     "none",
          cursor:     "pointer",
          color:      "#9A8F8F",
          fontSize:   "16px",
          alignSelf:  "flex-start",
          padding:    "0",
          lineHeight: 1,
          transition: "color 0.2s ease",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.color = "#7B1D35" }}
        onMouseLeave={(e) => { e.currentTarget.style.color = "#9A8F8F" }}
      >
        {String.fromCharCode(215)}
      </button>
    </div>
  )
}

export default function CartDrawer() {
  const { items, isOpen, closeCart, getTotal, clearCart } = useCartStore()
  const total = getTotal()
  const count = items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeCart}
        style={{
          position:   "fixed",
          inset:      0,
          background: "rgba(45,49,66,0.5)",
          zIndex:     60,
          opacity:    isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "opacity 0.4s ease",
          backdropFilter: "blur(2px)",
        }}
      />

      {/* Drawer */}
      <div
        style={{
          position:   "fixed",
          top:        0,
          right:      0,
          bottom:     0,
          width:      "100%",
          maxWidth:   "420px",
          background: "#FAF8F6",
          zIndex:     70,
          transform:  isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          display:    "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div style={{
          padding:      "1.5rem",
          borderBottom: "1px solid #E2DBD5",
          display:      "flex",
          alignItems:   "center",
          justifyContent: "space-between",
        }}>
          <div>
            <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.5rem", fontWeight: 300, color: "#2D3142" }}>
              Your Cart
            </h2>
            <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "11px", color: "#9A8F8F", letterSpacing: "0.1em" }}>
              {count} {count === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            onClick={closeCart}
            style={{
              background: "none",
              border:     "none",
              cursor:     "pointer",
              fontSize:   "1.5rem",
              color:      "#9A8F8F",
              lineHeight: 1,
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#2D3142" }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#9A8F8F" }}
          >
            {String.fromCharCode(215)}
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "0 1.5rem" }}>
          {items.length === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem 0" }}>
              <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.5rem", fontWeight: 300, color: "#9A8F8F", marginBottom: "1rem" }}>
                Your cart is empty
              </p>
              <button
                onClick={closeCart}
                style={{
                  fontFamily:    "DM Sans, sans-serif",
                  fontSize:      "11px",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color:         "#7B1D35",
                  background:    "none",
                  border:        "none",
                  cursor:        "pointer",
                  textDecoration: "underline",
                }}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div>
              {items.map((item) => (
                <CartItem key={item.key} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: "1.5rem", borderTop: "1px solid #E2DBD5" }}>
            {/* Subtotal */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#9A8F8F" }}>
                Subtotal
              </p>
              <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "1.5rem", color: "#2D3142" }}>
                ${total}
              </p>
            </div>

            <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "11px", color: "#9A8F8F", textAlign: "center", marginBottom: "1rem" }}>
              Shipping calculated at checkout
            </p>

            {/* Checkout Button */}
            <button style={{
              width:         "100%",
              padding:       "18px",
              background:    "#7B1D35",
              color:         "#F0D5A8",
              border:        "none",
              fontFamily:    "DM Sans, sans-serif",
              fontSize:      "12px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              cursor:        "pointer",
              marginBottom:  "0.75rem",
              transition:    "background 0.3s ease",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#2D3142" }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#7B1D35" }}
            >
              Proceed to Checkout
            </button>

            {/* Continue Shopping */}
            <button
              onClick={closeCart}
              style={{
                width:         "100%",
                padding:       "14px",
                background:    "transparent",
                color:         "#2D3142",
                border:        "1px solid #E2DBD5",
                fontFamily:    "DM Sans, sans-serif",
                fontSize:      "12px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                cursor:        "pointer",
                transition:    "all 0.3s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#F5F2EF" }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent" }}
            >
              Continue Shopping
            </button>

            {/* Clear Cart */}
            <button
              onClick={clearCart}
              style={{
                display:       "block",
                margin:        "1rem auto 0",
                background:    "none",
                border:        "none",
                fontFamily:    "DM Sans, sans-serif",
                fontSize:      "11px",
                color:         "#9A8F8F",
                cursor:        "pointer",
                textDecoration: "underline",
                letterSpacing: "0.1em",
              }}
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  )
}
