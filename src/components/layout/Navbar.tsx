import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [isOpen, setIsOpen]     = useState(false);
  const [visible, setVisible]   = useState(true);
  const lastScrollY              = useRef(0);
  const location                 = useLocation();
  const navigate                 = useNavigate();

  /* Hide on scroll-down, show on scroll-up */
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 10) {
        setVisible(true);
      } else if (currentY > lastScrollY.current + 8) {
        setVisible(false);
        setIsOpen(false);
      } else if (lastScrollY.current - currentY > 4) {
        setVisible(true);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* Close mobile menu on route change */
  useEffect(() => { setIsOpen(false); }, [location]);

  const navLinks = [
    { name: 'HOME',       path: '/',        exact: true  },
    { name: 'ABOUT US',   path: '/about',   exact: false },
    { name: 'PRODUCTS',   path: '/products',exact: false },
    { name: 'CONTACT US', path: '/contact', exact: false },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: { path: string; isHash?: boolean }) => {
    if (link.isHash) {
      e.preventDefault();
      const id = link.path.split('#')[1];
      if (location.pathname !== '/') {
        window.location.href = link.path;
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  /* REQUEST A QUOTE: scroll to form if on home, else navigate to /request-quote */
  const handleRequestQuote = (e: React.MouseEvent) => {
    e.preventDefault();
    if (location.pathname === '/') {
      const el = document.getElementById('resources');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
        return;
      }
    }
    navigate('/request-quote');
    setIsOpen(false);
  };

  return (
    <>
      <nav className={`fixed left-0 right-0 z-50 border-b bg-white py-2 shadow-sm border-slate-100 transition-transform duration-300 ease-in-out ${visible ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">

            {/* Logo */}
            <Link to="/" className="flex items-center group">
              <img
                src="/logo (2).jpg"
                alt="Koremto General Trading PLC"
                className="h-14 w-auto object-contain"
              />
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => {
                const active = link.path === '/'
                  ? location.pathname === '/'
                  : location.pathname === link.path;
                return (
                  <a
                    key={link.name}
                    href={link.path}
                    onClick={(e) => handleNavClick(e, link)}
                    className={cn(
                      'text-[11px] font-extrabold transition-colors hover:text-[#1E7F38] relative group py-2 tracking-wider cursor-pointer',
                      active ? 'text-[#1E7F38]' : 'text-[#081E3B]/90'
                    )}
                  >
                    {link.name}
                    <span className={cn(
                      'absolute bottom-0 left-0 w-0 h-[3px] bg-[#1E7F38] rounded-full transition-all duration-300 group-hover:w-full',
                      active ? 'w-full' : ''
                    )} />
                  </a>
                );
              })}
            </div>

            {/* Right: CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <button onClick={handleRequestQuote}>
                <Button
                  size="sm"
                  className="bg-[#1E7F38] hover:bg-[#1E7F38]/90 text-white border-none rounded-md px-5 font-extrabold text-xs shadow-md shadow-[#1E7F38]/20 flex items-center gap-1.5 h-9 cursor-pointer"
                >
                  REQUEST A QUOTE
                  <ArrowRight size={13} />
                </Button>
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              className="lg:hidden p-2 rounded-lg text-[#081E3B]"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

          </div>
        </div>

        {/* Mobile Nav */}
        <div
          className={cn(
            'lg:hidden absolute top-full left-0 right-0 bg-white border-b shadow-xl transition-all duration-300 overflow-hidden',
            isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
          )}
        >
          <div className="flex flex-col p-4 gap-1">
            {navLinks.map((link) => {
              const active = link.path === '/' ? location.pathname === '/' : location.pathname === link.path;
              return (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={(e) => { handleNavClick(e, link); setIsOpen(false); }}
                  className={cn(
                    'text-xs font-bold py-3 px-4 rounded-xl transition-colors cursor-pointer',
                    active ? 'text-[#1E7F38] bg-[#1E7F38]/5' : 'text-[#081E3B] hover:bg-slate-50'
                  )}
                >
                  {link.name}
                </a>
              );
            })}

            <div className="pt-3 mt-2 border-t border-slate-100">
              <button onClick={handleRequestQuote} className="w-full mt-1">
                <Button className="w-full bg-[#1E7F38] hover:bg-[#1E7F38]/90 text-white border-none rounded-lg font-bold flex items-center justify-center gap-1.5 h-11 cursor-pointer">
                  REQUEST A QUOTE
                  <ArrowRight size={14} />
                </Button>
              </button>
            </div>
          </div>
        </div>

      </nav>
    </>
  );
};

export default Navbar;