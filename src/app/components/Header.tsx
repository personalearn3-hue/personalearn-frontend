import { Menu, X, Sun, Moon } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router";
import { useTheme } from "next-themes";
import { RoleSwitcher } from "./RoleSwitcher";
import { useRole } from "../context/RoleContext";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? "bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent font-medium border-b-2 border-pink-500 pb-0.5"
    : "text-gray-600 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 transition-colors";

const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? "block bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent font-medium"
    : "block text-gray-600 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 transition-colors";

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      aria-label="Toggle dark mode"
    >
      {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isLoggedIn } = useRole();

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-700">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
              personaLearn
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <a href="/#avatars" className="text-gray-600 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 transition-colors">
              Avatar Store
            </a>
            <a href="/#curriculum" className="text-gray-600 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 transition-colors">
              Curriculum Store
            </a>
            <NavLink to="/creators" className={navLinkClass}>
              Creators
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
            <ThemeToggle />
            {isLoggedIn ? (
              <RoleSwitcher />
            ) : (
              <>
                <NavLink to="/login" className={navLinkClass}>
                  Login
                </NavLink>
                <Link
                  to="/signup"
                  className="px-6 py-2 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-full hover:shadow-lg transition-all"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile: theme toggle + menu button */}
          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 dark:text-gray-200 p-2"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <NavLink to="/" end onClick={closeMenu} className={mobileNavLinkClass}>
              Home
            </NavLink>
            <a href="/#avatars" onClick={closeMenu} className="block text-gray-600 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 transition-colors">
              Avatar Store
            </a>
            <a href="/#curriculum" onClick={closeMenu} className="block text-gray-600 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 transition-colors">
              Curriculum Store
            </a>
            <NavLink to="/creators" onClick={closeMenu} className={mobileNavLinkClass}>
              Creators
            </NavLink>
            <NavLink to="/about" onClick={closeMenu} className={mobileNavLinkClass}>
              About
            </NavLink>
            {isLoggedIn ? (
              <RoleSwitcher />
            ) : (
              <>
                <NavLink to="/login" onClick={closeMenu} className={mobileNavLinkClass}>
                  Login
                </NavLink>
                <Link
                  to="/signup"
                  onClick={closeMenu}
                  className="block w-full text-center px-6 py-2 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-full hover:shadow-lg transition-all"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}