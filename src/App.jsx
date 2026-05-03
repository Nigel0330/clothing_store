import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home          from "./pages/Home"
import ProductDetail from "./pages/ProductDetail"
import CartDrawer    from "./components/ui/CartDrawer"
import CustomCursor  from "./components/ui/CustomCursor"
import useSmoothScroll from "./hooks/useSmoothScroll"

function AppContent() {
  useSmoothScroll()

  return (
    <>
      <CustomCursor />
      <CartDrawer />
      <Routes>
        <Route path="/"            element={<Home />}          />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
