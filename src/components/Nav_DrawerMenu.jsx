import { motion as Motion, AnimatePresence } from "framer-motion";
import { NavLink } from "react-router-dom";
import { X } from "lucide-react";
import Button from "./ui/Button";

const Nav_DrawerMenu = ({ isOpen, onClose, navItems }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/70 z-40"
          />

          <Motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 h-full w-4/5 sm:w-2/5 bg-ink text-paper z-50 p-8 flex flex-col"
          >
            <div className="flex justify-end">
              <button onClick={onClose} aria-label="Close menu" className="text-paper/70 hover:text-paper">
                <X size={24} />
              </button>
            </div>

            <ul className="mt-10 flex-1">
              {navItems.map((item, index) => (
                <li key={index} className="border-b border-paper/10">
                  <NavLink
                    to={item.href}
                    onClick={onClose}
                    className="block py-4 font-display text-2xl hover:text-ember transition-colors"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="space-y-4">
              <Button to="/contact" variant="primary" onClick={onClose} className="w-full">
                Contact Us
              </Button>
              <p className="text-sm text-paper/50 text-center">+234 805 5603 608</p>
            </div>
          </Motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Nav_DrawerMenu;
