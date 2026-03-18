import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, GraduationCap } from 'lucide-react';
import { navigationConfig } from '../config';

export function Navigation() {
  // Null check: if config is empty, render nothing
  if (!navigationConfig.brandName) return null;

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const navLinks = navigationConfig.navLinks;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md py-3 shadow-sm'
          : 'bg-transparent py-5'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollToSection('#hero')}
          className="flex items-center gap-2 group"
          aria-label={navigationConfig.brandName}
        >
          <GraduationCap className={`w-7 h-7 transition-colors duration-300 ${isScrolled ? 'text-black' : 'text-black'}`} aria-hidden="true" />
          <div className="flex flex-col">
            <span className={`font-display font-semibold text-lg tracking-tight transition-colors duration-300 ${isScrolled ? 'text-black' : 'text-black'}`}>
              {navigationConfig.brandName}
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8" role="menubar">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className="relative"
              onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
              onMouseLeave={() => setActiveDropdown(null)}
              role="none"
            >
              <button
                onClick={() => !link.dropdown && scrollToSection(link.href)}
                className={`flex items-center gap-1 text-sm font-ui font-medium transition-colors duration-300 py-2 ${
                  isScrolled ? 'text-gray-700 hover:text-black' : 'text-gray-700 hover:text-black'
                }`}
                role="menuitem"
                aria-haspopup={link.dropdown ? 'true' : undefined}
                aria-expanded={link.dropdown ? activeDropdown === link.name : undefined}
              >
                {link.name}
                {link.dropdown && (
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${
                    activeDropdown === link.name ? 'rotate-180' : ''
                  }`} aria-hidden="true" />
                )}
              </button>

              {/* Dropdown Menu */}
              {link.dropdown && (
                <div
                  className={`absolute top-full left-0 pt-2 transition-all duration-300 ${
                    activeDropdown === link.name
                      ? 'opacity-100 visible translate-y-0'
                      : 'opacity-0 invisible -translate-y-2'
                  }`}
                  role="menu"
                >
                  <div className="bg-white rounded-xl overflow-hidden min-w-[240px] shadow-lg border border-gray-100">
                    {link.dropdown.map((item) => (
                      <button
                        key={item.name}
                        onClick={() => scrollToSection(item.href)}
                        className="block w-full text-left px-5 py-3 text-sm font-ui text-gray-600 hover:bg-gray-50 hover:text-black transition-colors"
                        role="menuitem"
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Button */}
        {navigationConfig.ctaButtonText && (
          <button
            onClick={() => scrollToSection('#courses')}
            className="hidden lg:block btn-primary"
            aria-label={navigationConfig.ctaButtonText}
          >
            {navigationConfig.ctaButtonText}
          </button>
        )}

        {/* Mobile Menu Button */}
        <button
          className={`lg:hidden p-2 ${isScrolled ? 'text-black' : 'text-black'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-[60px] bg-white/98 backdrop-blur-lg transition-all duration-300 ${
          isMobileMenuOpen
            ? 'opacity-100 visible'
            : 'opacity-0 invisible pointer-events-none'
        }`}
        role="menu"
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="container-custom py-8 flex flex-col gap-1">
          {navLinks.map((link, index) => (
            <div
              key={link.name}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {link.dropdown ? (
                <div>
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === link.name ? null : link.name)}
                    className="flex items-center justify-between w-full py-4 text-base font-ui font-medium text-gray-800 border-b border-gray-100"
                    aria-expanded={activeDropdown === link.name}
                    role="menuitem"
                  >
                    <span>{link.name}</span>
                    <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${
                      activeDropdown === link.name ? 'rotate-180' : ''
                    }`} aria-hidden="true" />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      activeDropdown === link.name ? 'max-h-80' : 'max-h-0'
                    }`}
                    role="menu"
                  >
                    {link.dropdown.map((item) => (
                      <button
                        key={item.name}
                        onClick={() => scrollToSection(item.href)}
                        className="block w-full text-left pl-4 py-3 text-gray-600 hover:text-black font-body"
                        role="menuitem"
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => scrollToSection(link.href)}
                  className="flex items-center gap-3 w-full py-4 text-base font-ui font-medium text-gray-800 border-b border-gray-100 hover:text-black transition-colors"
                  role="menuitem"
                >
                  {link.name}
                </button>
              )}
            </div>
          ))}

          {navigationConfig.ctaButtonText && (
            <button
              onClick={() => scrollToSection('#courses')}
              className="btn-primary mt-6 text-center"
              role="menuitem"
            >
              {navigationConfig.ctaButtonText}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
