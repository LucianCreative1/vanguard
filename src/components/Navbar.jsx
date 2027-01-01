import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router";
import { navlinks } from "../data/navlinks";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className={`fixed inset-x-0 top-0 z-50 flex flex-col ${open ? "h-dvh md:h-auto" : ""} `}>
      <header className="flex justify-between px-6 md:px-12 py-5 text-ink md:text-ivory bg-ivory md:bg-ink items-center">
        <Link to="/" className="uppercase font-heading text-2xl tracking-[6px] ">
          Vanguard
        </Link>
        <nav className="gap-6 text-[14px] hidden md:flex">
          {navlinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => (isActive ? "text-orange" : "text-ivory")}>
              {link.name}
            </NavLink>
          ))}
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </header>

      {open && (
        <>
          <nav
            onClick={(e) => e.target.closest("a") && setOpen(false)}
            className="flex max-h-full flex-col overflow-y-auto bg-ivory px-6 pb-6 text-ink md:hidden">
            <Link to="/" className="border-b border-[#E6DDCE] py-[17px]">
              Home
            </Link>
            <Link to="/services" className="border-b border-[#E6DDCE] py-[17px]">
              Services
            </Link>
            <Link to="/services#how-it-works" className="border-b border-[#E6DDCE] py-[17px]">
              How It Works
            </Link>
            <Link to="/about" className="border-b border-[#E6DDCE] py-[17px]">
              About
            </Link>
            <Link to="/packages" className="border-b border-[#E6DDCE] py-[17px]">
              Packages
            </Link>
            <Link to="/packages#faq" className="border-b border-[#E6DDCE] py-[17px]">
              FAQ
            </Link>
            <Link to="/contact" className="border-b border-[#E6DDCE] py-[17px]">
              Contact
            </Link>
            <Link to="/contact" className="bg-orange text-ink text-center font-bold p-[17px] m-4 ">
              Book a Visibility Audit
            </Link>
          </nav>
          <div
            onClick={() => setOpen(false)}
            aria-hidden="true"
            className="flex-1 bg-ink/3uad0 backdrop-blur-sm md:hidden"
          />
        </>
      )}
    </div>
  );
}
