import { NavLink } from "react-router-dom";
import Logo from "../assets/Logo.png";
import { navItems } from "../constants";
import Container from "./ui/Container";

const PageFooter = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper">
      <Container className="py-16">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <img src={Logo} alt="GM Lawason Studios" className="h-10 w-auto mb-6" />
            <p className="text-paper/60 text-sm leading-relaxed max-w-xs">
              Xpress House, Off Otumba Jobi Fele Way, Alausa Ikeja, Lagos State.
            </p>
          </div>

          <div>
            <span className="text-xs uppercase tracking-widest2 text-paper/40">
              Studio
            </span>
            <ul className="mt-4 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <NavLink
                    to={item.href}
                    className="text-sm text-paper/70 hover:text-ember transition-colors"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="text-xs uppercase tracking-widest2 text-paper/40">
              Get In Touch
            </span>
            <ul className="mt-4 space-y-3 text-sm text-paper/70">
              <li>
                <a
                  href="mailto:GMLawasonstudios@gmail.com"
                  className="hover:text-ember transition-colors"
                >
                  GMLawasonstudios@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+2348055603608" className="hover:text-ember transition-colors">
                  +234 805 5603 608
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/GMLawasonstudios"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-ember transition-colors"
                >
                  @GMLawasonstudios
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-paper/10 text-center text-paper/40 text-xs">
          <p>Copyright &copy; GM Lawason Studios {year}. All Rights Reserved.</p>
        </div>
      </Container>
    </footer>
  );
};

export default PageFooter;
