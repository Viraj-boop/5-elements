import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "glass py-3" : "bg-transparent py-5"
      }`}
      aria-label="Main navigation"
    >
      <div className="container mx-auto flex items-center justify-between px-4">
        <a href="#" className="font-display text-xl md:text-2xl font-bold text-gradient-gold">
          The Five Elements
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors duration-300 tracking-wide uppercase"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservation"
            className="btn-gold px-5 py-2.5 rounded-full text-sm uppercase tracking-wider"
          >
            Reserve a Table
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden text-foreground p-2"
          aria-label="Toggle menu"
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isMobileOpen && (
        <div className="md:hidden glass mt-2 mx-4 rounded-xl p-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileOpen(false)}
              className="block text-sm font-medium text-foreground/80 hover:text-primary transition-colors uppercase tracking-wide"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservation"
            onClick={() => setIsMobileOpen(false)}
            className="block btn-gold text-center px-5 py-2.5 rounded-full text-sm uppercase tracking-wider"
          >
            Reserve a Table
          </a>
          <a
            href="tel:08460433863"
            className="flex items-center gap-2 text-sm text-primary"
          >
            <Phone size={16} /> 08460433863
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
