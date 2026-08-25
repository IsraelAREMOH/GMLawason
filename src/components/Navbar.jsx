import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Logo from "../assets/Logo.png";
import { navItems } from "../constants";
import { Menu } from "lucide-react";
import { NavLink } from "react-router-dom";
import Nav_DrawerMenu from "./Nav_DrawerMenu";
import Container from "./ui/Container";
import Button from "./ui/Button";

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const threshold = () => window.innerHeight * 0.6;
    const onScroll = () => setScrolled(window.scrollY > threshold());
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  const getNavLinkClass = ({ isActive }) =>
    `text-sm tracking-wide transition-colors duration-300 pb-1 border-b ${
      isActive
        ? "text-ember border-ember"
        : "text-paper/80 border-transparent hover:text-paper"
    }`;

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled ? "bg-ink shadow-[0_1px_0_0_rgba(250,246,238,0.08)]" : "bg-gradient-to-b from-ink/70 to-transparent"
      }`}
    >
      <Container>
        <div className="flex justify-between items-center py-4">
          <NavLink to="/" className="flex items-center flex-shrink-0">
            <img src={Logo} alt="GM Lawason Studios" className="h-9 w-auto" />
          </NavLink>

          <ul className="hidden lg:flex items-center gap-10">
            {navItems.map((item, index) => (
              <li key={index}>
                <NavLink className={getNavLinkClass} to={item.href}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center">
            <Button to="/contact" variant="primary" className="!py-2.5 !px-6">
              Contact Us
            </Button>
          </div>

          <button
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="lg:hidden text-paper"
          >
            <Menu size={24} />
          </button>
        </div>
      </Container>

      <Nav_DrawerMenu
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        navItems={navItems}
      />
    </nav>
  );
};

export default Navbar;
