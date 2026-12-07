import { Button } from "@/components/Button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { categories } from "@/data/categories";

const navLinks = [
  ...categories.map((c) => ({ to: c.path, label: c.label })),
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const desktopClass = ({ isActive }) =>
    `px-4 py-2 text-sm rounded-full transition-colors ${
      isActive ? "text-foreground bg-surface" : "text-muted-foreground hover:text-foreground hover:bg-surface"
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 transition-all duration-500 ${
        isScrolled || isMobileMenuOpen ? "glass-strong py-3" : "bg-transparent py-5"
      } z-50`}
    >
      <nav className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight hover:text-primary">
          NH<span className="text-primary">.</span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={desktopClass}>
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="hidden lg:block">
          <Button to="/#contact" size="sm">Contact Me</Button>
        </div>

        <button
          className="lg:hidden p-2 text-foreground cursor-pointer"
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {isMobileMenuOpen && (
        <div className="lg:hidden animate-fade-in">
          <div className="container mx-auto px-6 py-6 flex flex-col gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `text-lg py-2 ${isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Button to="/#contact" className="mt-2" onClick={() => setIsMobileMenuOpen(false)}>Contact Me</Button>
          </div>
        </div>
      )}
    </header>
  );
};
