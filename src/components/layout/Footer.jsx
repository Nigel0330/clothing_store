import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-brand-surface border-t border-brand-border mt-32">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link
              to="/"
              className="font-display text-3xl text-brand-charcoal hover:text-brand-burgundy transition-colors duration-300"
            >
              Rivlo
            </Link>
            <p className="mt-4 text-brand-muted text-sm leading-relaxed max-w-xs">
              Timeless pieces crafted for the modern wardrobe. Quality over
              quantity, always.
            </p>
            <div className="flex items-center gap-4 mt-6">
              {["IG", "TK", "PI"].map((s) => (
                <button
                  key={s}
                  className="w-8 h-8 border border-brand-border text-brand-muted hover:border-brand-burgundy hover:text-brand-burgundy transition-all duration-300 flex items-center justify-center text-[10px] tracking-widest"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="label-text text-brand-charcoal mb-4">Shop</p>
            <ul className="space-y-3">
              {[
                "New Arrivals",
                "Dresses",
                "Tops",
                "Outerwear",
                "Accessories",
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-brand-muted text-sm hover:text-brand-charcoal transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label-text text-brand-charcoal mb-4">Company</p>
            <ul className="space-y-3">
              {["About Us", "Careers", "Press", "Sustainability"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-brand-muted text-sm hover:text-brand-charcoal transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div>
            <p className="label-text text-brand-charcoal mb-4">Help</p>
            <ul className="space-y-3">
              {["FAQ", "Shipping", "Returns", "Size Guide", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-brand-muted text-sm hover:text-brand-charcoal transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-border pt-12 mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="label-text text-brand-charcoal mb-1">
                Join the List
              </p>
              <p className="text-brand-muted text-sm">
                Early access, new arrivals, exclusive offers.
              </p>
            </div>
            <div className="flex gap-0 max-w-md w-full">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-white border border-brand-border text-brand-charcoal placeholder:text-brand-muted px-4 py-3 text-sm outline-none focus:border-brand-burgundy transition-colors duration-300"
              />
              <button className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-brand-muted text-xs">
          <p>© 2026 Rivlo. All rights reserved.</p>
          <div className="flex gap-6">
            <a
              href="#"
              className="hover:text-brand-charcoal transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="hover:text-brand-cream transition-colors duration-300"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
