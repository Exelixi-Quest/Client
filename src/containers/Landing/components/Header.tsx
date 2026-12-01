import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { blueLogo } from "../../../assets";

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogoClick = () => {
    navigate(location.pathname === "/" ? "/explore" : "/");
  };

  useEffect(() => {
    const closeMenu = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", closeMenu);
    return () => document.removeEventListener("mousedown", closeMenu);
  }, []);

  return (
    <header
      ref={menuRef}
      className="sticky top-0 z-50 border-b border-blue-100 bg-white/95 backdrop-blur-xl"
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <button className="cursor-pointer" onClick={handleLogoClick} aria-label="Exelixi">
          <img className="h-12 w-auto" src={blueLogo} alt="Exelixi" />
        </button>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          <Link className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-700" to="/join">Career programs</Link>
          <Link className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-700" to="/devops-ai-support">DevOps &amp; AI support</Link>
          <Link className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-700" to="/automate-business">AI &amp; business automation</Link>
          <Link className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-700" to="/about">About us</Link>
          <Link className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-700" to="/contact">Contact us</Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-blue-700" to="/sign-in">Sign in</Link>
          <Link className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition-all hover:-translate-y-0.5 hover:bg-blue-700" to="/explore">
            Explore Exelixi
          </Link>
        </div>

        <button
          className="rounded-lg border border-blue-100 p-2 text-slate-700 lg:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isMenuOpen && (
        <nav className="border-t border-blue-100 bg-white px-4 py-5 lg:hidden" aria-label="Mobile navigation">
          <div className="container mx-auto flex flex-col gap-4">
            <Link className="text-slate-700" to="/join" onClick={() => setIsMenuOpen(false)}>Career programs</Link>
            <Link className="text-slate-700" to="/devops-ai-support" onClick={() => setIsMenuOpen(false)}>DevOps &amp; AI support</Link>
            <Link className="text-slate-700" to="/automate-business" onClick={() => setIsMenuOpen(false)}>AI &amp; business automation</Link>
            <Link className="text-slate-700" to="/about" onClick={() => setIsMenuOpen(false)}>About us</Link>
            <Link className="text-slate-700" to="/contact" onClick={() => setIsMenuOpen(false)}>Contact us</Link>
            <div className="flex gap-3 pt-2">
              <Link className="flex-1 rounded-lg border border-blue-200 px-4 py-3 text-center text-sm font-semibold text-slate-700" to="/sign-in">Sign in</Link>
              <Link className="flex-1 rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white" to="/explore">Explore Exelixi</Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
