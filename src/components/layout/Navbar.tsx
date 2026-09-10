import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const location = useLocation();
  const navigate = useNavigate();

  /* Prevent scroll jitter and keep navbar visible when menu is open */
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (isOpen) {
        setVisible(true);
        lastScrollY.current = currentY;
        return;
      }
      if (currentY < 50) {
        setVisible(true);
      } else if (currentY > lastScrollY.current + 12 && currentY > 80) {
        setVisible(false);
      } else if (lastScrollY.current - currentY > 8) {
        setVisible(true);
      }
      lastScrollY.current = Math.max(0, currentY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOpen]);

  /* Close mobile menu on route change */
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT US', path: '/about' },
    { name: 'PRODUCTS', path: '/products' },
    { name: 'GALLERY', path: '/gallery' },
    { name: 'CONTACT US', path: '/contact' },
  ];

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
      {/* Mobile Backdrop Blur Overlay */}
      <div
        className={cn(
          'fixed inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 z-40 lg:hidden',
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 border-b bg-white/95 backdrop-blur-md py-2 shadow-xs border-slate-100 transition-transform duration-300 ease-in-out',
          visible ? 'translate-y-0' : '-translate-y-full'
        )}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-14 md:h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center group shrink-0" onClick={() => setIsOpen(false)}>
              <img
                src="/logo (2).jpg"
                alt="Koremto General Trading PLC"
                className="h-11 sm:h-13 w-auto object-contain transition-transform group-hover:scale-[1.02]"
              />
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => {
                const active = link.path === '/'
                  ? location.pathname === '/'
                  : location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={cn(
                      'text-[11px] font-extrabold transition-colors hover:text-[#1E7F38] relative py-2 tracking-wider',
                      active ? 'text-[#1E7F38]' : 'text-[#081E3B]/90'
                    )}
                  >
                    {link.name}
                    <span
                      className={cn(
                        'absolute bottom-0 left-0 w-0 h-[2.5px] bg-[#1E7F38] rounded-full transition-all duration-300',
                        active ? 'w-full' : 'group-hover:w-full'
                      )}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Right: CTA (Desktop) */}
            <div className="hidden lg:flex items-center gap-3">
              <Button
                size="sm"
                onClick={handleRequestQuote}
                className="bg-[#1E7F38] hover:bg-[#1E7F38]/90 text-white border-none rounded-lg px-5 font-extrabold text-xs shadow-md shadow-[#1E7F38]/20 flex items-center gap-1.5 h-10 cursor-pointer transition-transform hover:scale-[1.02]"
              >
                REQUEST A QUOTE
                <ArrowRight size={13} />
              </Button>
            </div>

            {/* Mobile Toggle Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <Button
                size="sm"
                onClick={handleRequestQuote}
                className="bg-[#1E7F38] hover:bg-[#1E7F38]/90 text-white rounded-lg px-3 font-bold text-[11px] h-9 flex items-center gap-1 cursor-pointer sm:hidden"
              >
                Quote
              </Button>
              <button
                type="button"
                className="p-2.5 rounded-xl text-[#081E3B] hover:bg-slate-100 active:bg-slate-200 transition-colors focus:outline-none"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Nav Drawer */}
        <div
          className={cn(
            'lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-xl transition-all duration-300 ease-in-out overflow-hidden',
            isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
          )}
        >
          <div className="flex flex-col p-4 gap-1.5 bg-white">
            {navLinks.map((link) => {
              const active = link.path === '/'
                ? location.pathname === '/'
                : location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'text-sm font-bold py-3 px-4 rounded-xl transition-all flex items-center justify-between active:scale-[0.99]',
                    active
                      ? 'text-[#1E7F38] bg-[#1E7F38]/10 font-black'
                      : 'text-[#081E3B] hover:bg-slate-50'
                  )}
                >
                  <span>{link.name}</span>
                  <ChevronRight size={16} className={active ? 'text-[#1E7F38]' : 'text-slate-300'} />
                </Link>
              );
            })}

            <div className="pt-3 mt-2 border-t border-slate-100">
              <Button
                onClick={handleRequestQuote}
                className="w-full bg-[#1E7F38] hover:bg-[#1E7F38]/90 text-white border-none rounded-xl font-bold flex items-center justify-center gap-2 h-12 text-sm shadow-md shadow-[#1E7F38]/20 cursor-pointer"
              >
                REQUEST A QUOTE
                <ArrowRight size={15} />
              </Button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;