import React from 'react';
import { Link } from 'react-router-dom';


const Footer = () => {
  const year = new Date().getFullYear();

  const companyLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Our Team', path: '/about#team' },
    { name: 'Careers', path: '/about#careers' },
  ];

  const productLinks = [
    { name: 'Plastic Tiles', path: '/products?category=Plastic%20Tiles' },
    { name: 'Plastic Household', path: '/products?category=Plastic%20Household' },
    { name: 'Sika Waterproofing', path: '/products?category=Sika%20Waterproofing' },
    { name: 'Adhesives', path: '/products?category=Adhesives' },
  ];

  const supportLinks = [
    { name: 'Resources', path: '/#resources' },
    { name: 'FAQs', path: '/about#faq' },
  ];

  return (
    <footer className="bg-[#051429] text-white py-12 border-t border-[#0d2647]">
      <div className="container mx-auto px-4 md:px-6">

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">

          {/* Logo and info */}
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="flex items-center group">
              <img
                src="/logo (2).jpg"
                alt="Koremto General Trading PLC"
                className="h-14 w-auto object-contain bg-white rounded p-1"
              />
            </Link>
          </div>

          {/* Company links */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-white/50">COMPANY</h4>
            <ul className="space-y-2 text-xs">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-white/70 hover:text-[#1E7F38] transition-colors font-semibold">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-white/50">PRODUCTS</h4>
            <ul className="space-y-2 text-xs">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-white/70 hover:text-[#1E7F38] transition-colors font-semibold">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-white/50">SUPPORT</h4>
            <ul className="space-y-2 text-xs">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-white/70 hover:text-[#1E7F38] transition-colors font-semibold">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/40">
          <p>© {year} Finishing Material. All Rights Reserved.</p>
          <div className="flex gap-4 font-semibold">
            <Link to="/privacy" className="hover:text-[#1E7F38] transition-colors">Privacy Policy</Link>
            <span className="text-white/10">|</span>
            <Link to="/terms" className="hover:text-[#1E7F38] transition-colors">Terms & Conditions</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;