import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Products from '@/pages/Products';
import Gallery from '@/pages/Gallery';
import Contact from '@/pages/Contact';
import RequestQuote from '@/pages/RequestQuote';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import Terms from '@/pages/Terms';
import Admin from '@/pages/Admin';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PRODUCTS, GALLERY_IMAGES, CATEGORIES } from '@/lib/data';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  // Initialize mock database in localStorage with version check
  useEffect(() => {
    const CURRENT_VERSION = '3.0';
    const isOutdated = localStorage.getItem('koremto_db_version_v2') !== CURRENT_VERSION;

    if (isOutdated) {
      // Overwrite static data to sync new products, categories, and settings
      localStorage.removeItem('koremto_products');
      localStorage.removeItem('koremto_gallery');
      localStorage.removeItem('koremto_categories');
      localStorage.removeItem('koremto_settings');
      localStorage.setItem('koremto_db_version_v2', CURRENT_VERSION);
    }

    if (!localStorage.getItem('koremto_products')) {
      localStorage.setItem('koremto_products', JSON.stringify(PRODUCTS));
    }
    if (!localStorage.getItem('koremto_gallery')) {
      localStorage.setItem('koremto_gallery', JSON.stringify(GALLERY_IMAGES));
    }
    if (!localStorage.getItem('koremto_categories')) {
      localStorage.setItem('koremto_categories', JSON.stringify(CATEGORIES));
    }
    if (!localStorage.getItem('koremto_quotes')) {
      const defaultQuotes = [
        {
          id: 1,
          name: 'Abebe Balcha',
          email: 'abebe@construction.et',
          phone: '0911223344',
          productCategory: 'Sika Waterproofing',
          message: 'Requesting a wholesale quote for 50 bags of Sika Ceram 50 for a commercial building project in Bole.',
          status: 'Pending',
          date: new Date(Date.now() - 86400000 * 2).toLocaleDateString()
        },
        {
          id: 2,
          name: 'Marta Hailu',
          email: 'marta@interiors.com',
          phone: '0912345678',
          productCategory: 'Plastic Tiles',
          message: 'Looking for interlocking Deco Tiles 50x50. Need approximately 120 square meters for a residential showroom floor.',
          status: 'Contacted',
          date: new Date(Date.now() - 86400000).toLocaleDateString()
        }
      ];
      localStorage.setItem('koremto_quotes', JSON.stringify(defaultQuotes));
    }
    if (!localStorage.getItem('koremto_settings')) {
      const defaultSettings = {
        heroHeadline: "Quality Flooring & Construction Finishing Materials",
        heroSubheadline: "Established in 2009, Koremto General Trading PLC is a trusted importer and supplier of quality flooring and construction finishing materials. For over 15 years, we have provided affordable, reliable solutions to contractors, developers, businesses, and homeowners.",
        phone: "+251 92 990 0654",
        phone2: "",
        email: "Koremtoplc@gmail.com",
        email2: "",
        address: "Piassa, Shelom Building, Addis Ababa, Ethiopia",
        aboutText: "Established in 2009, Koremto General Trading PLC is a trusted importer and supplier of quality flooring and construction finishing materials. For over 15 years, the company has provided affordable, reliable solutions to contractors, developers, businesses, and homeowners.\n\nThe company also serves as a retail outlet for products manufactured by its sister company, Tana Plastic Factory. In 2021, Koremto partnered with Sika to distribute construction chemical products, expanding its offering to the construction sector. In 2025, the company entered the ceramic tile market through partnerships with importers and is currently pursuing distributorship opportunities with local manufacturers."
      };
      localStorage.setItem('koremto_settings', JSON.stringify(defaultSettings));
    }
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      {!isAdmin && <Navbar />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/request-quote" element={<RequestQuote />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      {!isAdmin && <Footer />}
      {!isAdmin && <WhatsAppButton />}
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;