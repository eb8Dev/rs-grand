import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const sectionIds = ['amenities', 'location', 'contact'];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('/');
  const location = useLocation();

  const currentPath = location.pathname;
  const baseHref = currentPath === '/grandeur' ? '/grandeur' : '/';
  const navLinks = [
    { name: 'Home', href: '/', isRoute: true },
    { name: "Women's PG", href: '/grandeur', isRoute: true },
    { name: 'Amenities', href: `${currentPath}#amenities`, isRoute: true },
    { name: 'Location', href: `${currentPath}#location`, isRoute: true },
    { name: 'Contact', href: `${currentPath}#contact`, isRoute: true },
  ];

  useEffect(() => {
    const updateActiveSection = () => {
      const offset = 140;
      let nextHref = baseHref;

      for (const id of sectionIds) {
        const element = document.getElementById(id);

        if (!element) {
          continue;
        }

        const top = element.getBoundingClientRect().top + window.scrollY;
        if (window.scrollY + offset >= top) {
          nextHref = `${currentPath}#${id}`;
        }
      }

      setActiveHref(nextHref);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [baseHref, currentPath]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  const isActive = (href) => activeHref === href;

  return (
    <nav className="fixed w-full bg-white/90 shadow-md backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold text-primary tracking-tight">
              RS GRAND <span className="text-accent">PG</span>
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`font-medium transition-colors ${
                    isActive(link.href)
                      ? 'text-accent underline underline-offset-8'
                      : 'text-gray-700 hover:text-accent'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-accent focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`block px-3 py-4 text-base font-medium transition-all ${
                  isActive(link.href)
                    ? 'text-accent bg-gray-50'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-accent'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
