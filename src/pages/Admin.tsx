import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Package, 
  Image as ImageIcon, 
  MessageSquareQuote, 
  LogOut, 
  Search, 
  CheckCircle,
  Clock,
  Plus,
  Edit2,
  Trash2,
  Settings as SettingsIcon,
  User,
  Lock,
  ChevronRight,
  Eye,
  Save,
  Globe,
  X,
  Menu
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Product, CATEGORIES, PRODUCTS } from '@/lib/data';
import { toast } from 'sonner';

type AdminProduct = Omit<Product, 'category'> & {
  category: string;
};

interface Quote {
  id: number;
  name: string;
  email: string;
  phone: string;
  productCategory: string;
  date: string;
  status: string;
  message: string;
}

interface GalleryItem {
  title: string;
  category: string;
  url: string;
}

interface ProductForm {
  name: string;
  category: string;
  subCategory: string;
  description: string;
  features: string;
  image: string;
  isComingSoon: boolean;
}

interface SettingsData {
  heroHeadline: string;
  heroSubheadline: string;
  phone: string;
  phone2: string;
  email: string;
  email2: string;
  address: string;
  aboutText: string;
}

const Admin = () => {
  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  // Data States
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  
  // Navigation
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Modals & Editors
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);
  
  // Product Form State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [productForm, setProductForm] = useState<ProductForm>({
    name: '',
    category: '',
    subCategory: '',
    description: '',
    features: '',
    image: '',
    isComingSoon: false
  });

  // Gallery Form State
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [editingGallery, setEditingGallery] = useState<GalleryItem | null>(null);
  const [galleryForm, setGalleryForm] = useState<GalleryItem>({
    title: '',
    category: '',
    url: ''
  });

  // Category Add State
  const [newCategoryName, setNewCategoryName] = useState('');

  // Website Content Settings State
  const [settingsForm, setSettingsForm] = useState({
    heroHeadline: '',
    heroSubheadline: '',
    phone: '',
    phone2: '',
    email: '',
    email2: '',
    address: '',
    aboutText: ''
  });

  // Load Database on Mount
  useEffect(() => {
    // Auth Check
    const authFlag = localStorage.getItem('koremto_admin_logged_in');
    const authStatus = authFlag === 'true';

    setIsLoggedIn(authStatus);

    // Load Data
    const storedQuotes = localStorage.getItem('koremto_quotes');
    const storedProducts = localStorage.getItem('koremto_products');
    const storedGallery = localStorage.getItem('koremto_gallery');
    const storedCats = localStorage.getItem('koremto_categories');
    const storedSettings = localStorage.getItem('koremto_settings');

    let parsedQuotes: Quote[] = [];
    let parsedProducts: AdminProduct[] = [];
    let parsedGallery: GalleryItem[] = [];
    let parsedCats: string[] = [];
    let parsedSettings: SettingsData = {
      heroHeadline: '',
      heroSubheadline: '',
      phone: '',
      phone2: '',
      email: '',
      email2: '',
      address: '',
      aboutText: ''
    };

    try {
      parsedQuotes = storedQuotes ? JSON.parse(storedQuotes) as Quote[] : [];
    } catch {
      parsedQuotes = [];
    }

    try {
      parsedProducts = storedProducts ? JSON.parse(storedProducts) as AdminProduct[] : PRODUCTS as AdminProduct[];
    } catch {
      parsedProducts = PRODUCTS as AdminProduct[];
    }

    try {
      parsedGallery = storedGallery ? JSON.parse(storedGallery) as GalleryItem[] : [];
    } catch {
      parsedGallery = [];
    }

    try {
      parsedCats = storedCats ? JSON.parse(storedCats) as string[] : [...CATEGORIES];
    } catch {
      parsedCats = [...CATEGORIES];
    }

    try {
      parsedSettings = storedSettings ? JSON.parse(storedSettings) as SettingsData : parsedSettings;
    } catch {
      // If settings data is malformed, fall back to defaults.
    }

    setQuotes(parsedQuotes);
    setProducts(parsedProducts);
    setGallery(parsedGallery);
    setCategories(parsedCats);

    setSettingsForm({
      heroHeadline: parsedSettings.heroHeadline || '',
      heroSubheadline: parsedSettings.heroSubheadline || '',
      phone: parsedSettings.phone || '',
      phone2: parsedSettings.phone2 || '',
      email: parsedSettings.email || '',
      email2: parsedSettings.email2 || '',
      address: parsedSettings.address || '',
      aboutText: parsedSettings.aboutText || ''
    });
  }, []);

  // Save changes to localStorage helper
  const updateLocalStorage = (key: string, data: unknown) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  // Auth Handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const credsMatch = username.trim() === 'admin' && password === 'admin';

    if (credsMatch) {
      localStorage.setItem('koremto_admin_logged_in', 'true');
      setIsLoggedIn(true);
      toast.success('Logged in successfully', { description: 'Welcome to Koremto Management Console' });
    } else {
      toast.error('Authentication Failed', { description: 'Invalid username or password credentials' });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('koremto_admin_logged_in');
    setIsLoggedIn(false);
    toast.success('Logged out successfully');
  };

  // Quote Actions
  const handleUpdateQuoteStatus = (id: number, newStatus: string) => {
    const updated = quotes.map(q => q.id === id ? { ...q, status: newStatus } : q);
    setQuotes(updated);
    updateLocalStorage('koremto_quotes', updated);
    if (selectedQuote && selectedQuote.id === id) {
      setSelectedQuote({ ...selectedQuote, status: newStatus });
    }
    toast.success(`Quote status updated to: ${newStatus}`);
  };

  const handleDeleteQuote = (id: number) => {
    const filtered = quotes.filter(q => q.id !== id);
    setQuotes(filtered);
    updateLocalStorage('koremto_quotes', filtered);
    setSelectedQuote(null);
    toast.success('Quote request deleted');
  };

  // Product CRUD
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductForm({
      name: '',
      category: categories[0] || CATEGORIES[0] || 'Plastic Tiles',
      subCategory: '',
      description: '',
      features: '',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800',
      isComingSoon: false
    });
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (prod: AdminProduct) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name,
      category: prod.category,
      subCategory: prod.subCategory || '',
      description: prod.description,
      features: prod.features.join(', '),
      image: prod.image,
      isComingSoon: !!prod.isComingSoon
    });
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name || !productForm.category || !productForm.description) {
      toast.error('Missing Required Fields');
      return;
    }

    const featureArray = productForm.features
      .split(',')
      .map(f => f.trim())
      .filter(f => f.length > 0);

    let updatedProducts = [...products];

    if (editingProduct) {
      // Edit existing
      updatedProducts = products.map(p => 
        p.id === editingProduct.id 
          ? { 
              ...p, 
              name: productForm.name,
              category: productForm.category,
              subCategory: productForm.subCategory || productForm.category,
              description: productForm.description,
              features: featureArray.length > 0 ? featureArray : p.features,
              image: productForm.image,
              isComingSoon: productForm.isComingSoon
            }
          : p
      );
      toast.success('Product updated successfully');
    } else {
      // Add new
      const newProd = {
        id: 'pt-' + Date.now(),
        name: productForm.name,
        category: productForm.category,
        subCategory: productForm.subCategory || productForm.category,
        description: productForm.description,
        features: featureArray.length > 0 ? featureArray : ['Premium quality', 'Durable solution'],
        image: productForm.image,
        isComingSoon: productForm.isComingSoon
      };
      updatedProducts.unshift(newProd);
      toast.success('Product added successfully');
    }

    setProducts(updatedProducts);
    updateLocalStorage('koremto_products', updatedProducts);
    setIsProductModalOpen(false);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      const filtered = products.filter(p => p.id !== id);
      setProducts(filtered);
      updateLocalStorage('koremto_products', filtered);
      toast.success('Product removed from catalog');
    }
  };

  // Gallery CRUD
  const handleOpenAddGallery = () => {
    setEditingGallery(null);
    setGalleryForm({
      title: '',
      category: categories[0] || 'Plastic Tiles',
      url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800'
    });
    setIsGalleryModalOpen(true);
  };

  const handleOpenEditGallery = (item: GalleryItem) => {
    setEditingGallery(item);
    setGalleryForm({
      title: item.title,
      category: item.category,
      url: item.url
    });
    setIsGalleryModalOpen(true);
  };

  const handleSaveGallery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryForm.title || !galleryForm.category || !galleryForm.url) {
      toast.error('All fields are required');
      return;
    }

    let updatedGallery = [...gallery];

    if (editingGallery) {
      updatedGallery = gallery.map(g => 
        (g.url === editingGallery.url && g.title === editingGallery.title)
          ? { ...g, title: galleryForm.title, category: galleryForm.category, url: galleryForm.url }
          : g
      );
      toast.success('Gallery item updated');
    } else {
      const newItem = {
        title: galleryForm.title,
        category: galleryForm.category,
        url: galleryForm.url
      };
      updatedGallery.unshift(newItem);
      toast.success('New gallery image published');
    }

    setGallery(updatedGallery);
    updateLocalStorage('koremto_gallery', updatedGallery);
    setIsGalleryModalOpen(false);
  };

  const handleDeleteGallery = (item: GalleryItem) => {
    if (confirm('Delete this gallery photo?')) {
      const filtered = gallery.filter(g => !(g.url === item.url && g.title === item.title));
      setGallery(filtered);
      updateLocalStorage('koremto_gallery', filtered);
      toast.success('Gallery photo removed');
    }
  };

  // Category Add
  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    if (categories.includes(newCategoryName.trim())) {
      toast.error('Category already exists');
      return;
    }

    const updated = [...categories, newCategoryName.trim()];
    setCategories(updated);
    updateLocalStorage('koremto_categories', updated);
    setNewCategoryName('');
    toast.success(`Category "${newCategoryName}" added successfully`);
  };

  // Content Settings Management
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateLocalStorage('koremto_settings', settingsForm);
    toast.success('Website content settings updated successfully!', {
      description: 'Changes are now live across all pages.'
    });
  };

  // Search logic for tabs
  const filteredQuotes = quotes.filter(q => 
    q.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.productCategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (q.message && q.message.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredProductsList = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredGalleryList = gallery.filter(g =>
    g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    g.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Compute Stats values
  const stats = [
    { title: 'Total Inquiries', value: quotes.length, icon: <MessageSquareQuote className="text-primary" />, trend: 'Live' },
    { title: 'Products in Catalog', value: products.length, icon: <Package className="text-accent" />, trend: 'Editable' },
    { title: 'Portfolio Photos', value: gallery.length, icon: <ImageIcon className="text-emerald-500" />, trend: 'Filterable' },
    { title: 'Pending Actions', value: quotes.filter(q => q.status === 'Pending').length, icon: <Clock className="text-amber-500" />, trend: 'New' },
  ];

  // RENDER LOGIN SCREEN
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-[#0F3D5E]/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-[#F7941D]/15 rounded-full blur-[120px]" />
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="bg-slate-950/80 backdrop-blur-xl p-8 rounded-3xl border border-slate-800 shadow-2xl text-white">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-800 shadow-xl p-2">
                <img src="/logo (2).jpg" alt="Logo" className="w-full h-full object-contain" />
              </div>
              <h1 className="text-2xl font-black tracking-tight">Koremto General Trading</h1>
              <p className="text-slate-400 text-sm mt-2 font-medium">Administration Portal Login</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Username</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 text-slate-500 w-5 h-5" />
                  <Input 
                    type="text" 
                    placeholder="Enter admin username" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="pl-11 h-12 bg-slate-900/50 border-slate-800 text-white rounded-xl focus:border-accent focus-visible:ring-accent font-semibold"
                  />
                </div>
                <span className="text-[10px] text-slate-500 font-bold block">Use username: <code className="text-accent bg-slate-900 px-1 py-0.5 rounded">admin</code></span>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 text-slate-500 w-5 h-5" />
                  <Input 
                    type="password" 
                    placeholder="Enter password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-11 h-12 bg-slate-900/50 border-slate-800 text-white rounded-xl focus:border-accent focus-visible:ring-accent font-semibold"
                  />
                </div>
                <span className="text-[10px] text-slate-500 font-bold block">Use password: <code className="text-accent bg-slate-900 px-1 py-0.5 rounded">admin</code></span>
              </div>

              <Button type="submit" className="w-full h-12 bg-accent hover:bg-accent/90 text-white font-bold rounded-xl text-base shadow-lg shadow-accent/20 cursor-pointer">
                Access Panel <ChevronRight className="ml-1 w-5 h-5" />
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      
      {/* Mobile Top Header */}
      <div className="md:hidden bg-[#0F3D5E] text-white p-4 flex items-center justify-between border-b border-[#082a42] sticky top-0 z-40">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center p-1 shrink-0">
            <img src="/logo (2).jpg" alt="Logo" className="w-full h-full object-contain" />
          </div>
          <span className="font-bold text-sm tracking-tight text-white">KOREMTO ADMIN</span>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-white/80 hover:text-white rounded-lg focus:outline-none cursor-pointer"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0F3D5E] text-white p-4 border-b border-[#082a42] space-y-2 sticky top-[65px] z-40 shadow-xl">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
            { id: 'quotes', label: 'Quote Inquiries', icon: <MessageSquareQuote size={18} />, badge: quotes.filter(q => q.status === 'Pending').length },
            { id: 'products', label: 'Manage Products', icon: <Package size={18} /> },
            { id: 'gallery', label: 'Manage Gallery', icon: <ImageIcon size={18} /> },
            { id: 'settings', label: 'Website Settings', icon: <SettingsIcon size={18} /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setSearchQuery(''); setIsMobileMenuOpen(false); }}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeTab === item.id
                  ? 'bg-accent text-white shadow-md'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                {item.icon}
                {item.label}
              </div>
              {item.badge && item.badge > 0 ? (
                <span className="bg-red-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full shrink-0">
                  {item.badge}
                </span>
              ) : null}
            </button>
          ))}
          <div className="pt-2 border-t border-white/10">
            <Button
              onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}
              variant="ghost"
              className="w-full justify-start gap-3 text-white/60 hover:text-white hover:bg-white/5 rounded-xl cursor-pointer"
            >
              <LogOut size={18} />
              Logout Account
            </Button>
          </div>
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="w-64 bg-[#0F3D5E] text-white hidden md:flex flex-col shrink-0 border-r border-[#082a42]">
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-slate-950/20">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center p-1 shrink-0">
              <img src="/logo (2).jpg" alt="Logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-tight leading-none text-white">KOREMTO</span>
              <span className="text-[9px] uppercase tracking-widest text-white/50 font-bold mt-1">Control Panel</span>
            </div>
          </div>
        </div>

        <nav className="flex-grow p-4 space-y-1.5">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
            { id: 'quotes', label: 'Quote Inquiries', icon: <MessageSquareQuote size={18} />, badge: quotes.filter(q => q.status === 'Pending').length },
            { id: 'products', label: 'Manage Products', icon: <Package size={18} /> },
            { id: 'gallery', label: 'Manage Gallery', icon: <ImageIcon size={18} /> },
            { id: 'settings', label: 'Website Settings', icon: <SettingsIcon size={18} /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setSearchQuery(''); }}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeTab === item.id 
                  ? 'bg-accent text-white shadow-md shadow-accent/15' 
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                {item.icon}
                {item.label}
              </div>
              {item.badge && item.badge > 0 ? (
                <span className="bg-red-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full shrink-0">
                  {item.badge}
                </span>
              ) : null}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Button 
            onClick={handleLogout}
            variant="ghost" 
            className="w-full justify-start gap-3 text-white/60 hover:text-white hover:bg-white/5 rounded-xl cursor-pointer"
          >
            <LogOut size={18} />
            Logout Account
          </Button>
        </div>
      </aside>

      {/* Main Panel Content Area */}
      <main className="flex-grow p-8 overflow-y-auto pt-8 max-w-7xl mx-auto w-full">
        
        {/* Top Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight capitalize">{activeTab.replace('-', ' ')}</h1>
            <p className="text-slate-500 text-sm font-semibold">Store, product, and lead administration parameters</p>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            {activeTab !== 'settings' && (
              <div className="relative flex-grow md:w-64">
                <Search className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
                <Input 
                  placeholder={`Search ${activeTab}...`} 
                  className="pl-10 h-11 bg-white border-slate-200 focus-visible:ring-accent rounded-xl font-medium"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            )}
            
            {activeTab === 'products' && (
              <Button onClick={handleOpenAddProduct} className="bg-accent hover:bg-accent/90 text-white font-bold h-11 px-5 rounded-xl shadow-md cursor-pointer">
                <Plus size={18} className="mr-1" /> Add Product
              </Button>
            )}
            {activeTab === 'gallery' && (
              <Button onClick={handleOpenAddGallery} className="bg-accent hover:bg-accent/90 text-white font-bold h-11 px-5 rounded-xl shadow-md cursor-pointer">
                <Plus size={18} className="mr-1" /> Add Installation
              </Button>
            )}
          </div>
        </header>

        {/* Global Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <Card key={i} className="border-none shadow-sm rounded-2xl bg-white">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <h3 className="text-slate-400 text-xs font-black uppercase tracking-wider">{stat.title}</h3>
                  <p className="text-3xl font-black text-slate-950 mt-2">{stat.value}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">{stat.icon}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* TAB 1: DASHBOARD VIEW */}
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Quick Quote panel */}
            <Card className="lg:col-span-2 border-none shadow-sm rounded-2xl bg-white overflow-hidden">
              <CardHeader className="border-b border-slate-100 bg-white py-5 px-6">
                <CardTitle className="text-lg font-bold text-primary">Pending Inquiries Quick View</CardTitle>
                <CardDescription className="text-xs font-semibold">Immediate attention items waiting review</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="font-bold text-slate-600">Customer</TableHead>
                        <TableHead className="font-bold text-slate-600">Category</TableHead>
                        <TableHead className="font-bold text-slate-600">Date</TableHead>
                        <TableHead className="font-bold text-slate-600">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {quotes.filter(q => q.status === 'Pending').length > 0 ? (
                        quotes.filter(q => q.status === 'Pending').slice(0, 5).map((quote) => (
                          <TableRow key={quote.id} className="hover:bg-slate-50/50 cursor-pointer" onClick={() => setSelectedQuote(quote)}>
                            <TableCell className="font-bold text-slate-900">{quote.name}</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5">
                                {quote.productCategory}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-slate-500 text-sm font-semibold">{quote.date}</TableCell>
                            <TableCell>
                              <Badge className="bg-amber-100 text-amber-800 border-none font-bold">
                                {quote.status}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={4} className="h-44 text-center text-slate-400 font-bold">
                            <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                            Zero pending inquiries! All items processed.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Quick Category Manager */}
            <div className="space-y-6">
              <Card className="border-none shadow-sm rounded-2xl bg-white">
                <CardHeader className="border-b border-slate-100 py-5 px-6">
                  <CardTitle className="text-lg font-bold text-primary">Catalog Categories</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <form onSubmit={handleAddCategory} className="flex gap-2 mb-4">
                    <Input 
                      placeholder="New category..." 
                      className="h-10 bg-slate-50 border-slate-200 focus-visible:ring-accent rounded-xl"
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                    />
                    <Button type="submit" className="bg-[#0F3D5E] hover:bg-[#0B2E46] text-white font-bold h-10 px-4 rounded-xl cursor-pointer">
                      Add
                    </Button>
                  </form>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {categories.map((cat, idx) => (
                      <Badge key={idx} className="bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200 shadow-none py-1.5 px-3 rounded-lg font-bold text-xs">
                        {cat}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Instructions Panel */}
              <div className="bg-[#0F3D5E]/5 border border-[#0F3D5E]/10 p-6 rounded-2xl text-sm">
                <h4 className="font-bold text-[#0F3D5E] mb-2 flex items-center gap-1.5">
                  <Globe className="w-5 h-5 shrink-0" /> Local CMS System
                </h4>
                <p className="text-slate-600 leading-relaxed text-xs">
                  This administrative panel lets you orchestrate Koremto's corporate site contents locally using your browser's persistent sandbox (`localStorage`). Any products you create or edits you publish will instantly modify the public products catalog, gallery listings, and customer quotes database!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: QUOTE REQUESTS MANAGEMENT */}
        {activeTab === 'quotes' && (
          <Card className="border-none shadow-sm bg-white rounded-2xl overflow-hidden">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-bold">Customer Name</TableHead>
                      <TableHead className="font-bold">Contact Coordinates</TableHead>
                      <TableHead className="font-bold">Category Requested</TableHead>
                      <TableHead className="font-bold">Date Received</TableHead>
                      <TableHead className="font-bold">Status</TableHead>
                      <TableHead className="text-right font-bold pr-6">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredQuotes.length > 0 ? (
                      filteredQuotes.map((quote) => (
                        <TableRow key={quote.id} className="hover:bg-slate-50/50">
                          <TableCell className="font-bold text-slate-900">{quote.name}</TableCell>
                          <TableCell className="text-slate-500 font-semibold text-xs leading-normal py-3">
                            {quote.email}
                            <div className="text-slate-400 font-bold mt-0.5">{quote.phone}</div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-[#0F3D5E] border-primary/20 bg-primary/5">
                              {quote.productCategory}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-slate-500 font-semibold text-sm">{quote.date}</TableCell>
                          <TableCell>
                            <span className={`inline-block py-1 px-3 rounded-full text-xs font-bold uppercase tracking-wider ${
                              quote.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                              quote.status === 'Contacted' ? 'bg-blue-100 text-blue-800' :
                              quote.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                              'bg-slate-100 text-slate-800'
                            }`}>
                              {quote.status}
                            </span>
                          </TableCell>
                          <TableCell className="text-right pr-6">
                            <div className="flex justify-end gap-2">
                              <Button 
                                onClick={() => setSelectedQuote(quote)} 
                                size="icon" 
                                variant="outline" 
                                className="h-9 w-9 rounded-lg border-slate-200 text-[#0F3D5E] hover:bg-slate-50 cursor-pointer"
                              >
                                <Eye size={16} />
                              </Button>
                              <Button 
                                onClick={() => handleDeleteQuote(quote.id)} 
                                size="icon" 
                                variant="outline" 
                                className="h-9 w-9 rounded-lg border-red-100 text-red-500 hover:bg-red-50 cursor-pointer"
                              >
                                <Trash2 size={16} />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={6} className="h-44 text-center text-slate-400 font-medium">
                          No matching quote requests found.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* TAB 3: PRODUCTS MANAGEMENT */}
        {activeTab === 'products' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProductsList.map((product) => (
              <Card key={product.id} className="overflow-hidden border-none shadow-sm bg-white rounded-2xl flex flex-col h-full group">
                <div className="aspect-[16/10] bg-slate-100 relative">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge className="bg-white/95 text-[#0F3D5E] border-none font-bold py-1.5 px-3 rounded-lg text-xs">
                      {product.subCategory}
                    </Badge>
                    {product.isComingSoon && (
                      <Badge className="bg-amber-500 text-white border-none font-bold py-1.5 px-3 rounded-lg text-xs">
                        Coming Soon
                      </Badge>
                    )}
                  </div>
                </div>
                <CardContent className="p-6 flex flex-col flex-grow">
                  <div className="flex-grow">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-accent transition-colors mb-2 line-clamp-1">{product.name}</h3>
                    <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-2">{product.category}</p>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-3 mb-6">{product.description}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex justify-end gap-2 mt-auto">
                    <Button 
                      onClick={() => handleOpenEditProduct(product)} 
                      variant="outline" 
                      size="sm" 
                      className="rounded-lg h-9 border-slate-200 font-bold text-[#0F3D5E] hover:bg-slate-50 cursor-pointer"
                    >
                      <Edit2 size={14} className="mr-1" /> Edit
                    </Button>
                    <Button 
                      onClick={() => handleDeleteProduct(product.id)} 
                      variant="outline" 
                      size="sm" 
                      className="rounded-lg h-9 border-red-100 font-bold text-red-500 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 size={14} className="mr-1" /> Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* TAB 4: GALLERY MANAGEMENT */}
        {activeTab === 'gallery' && (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredGalleryList.map((item, idx) => (
              <Card key={idx} className="overflow-hidden border-none shadow-sm bg-white rounded-2xl flex flex-col h-full">
                <div className="aspect-[4/3] bg-slate-100 relative">
                  <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
                  <Badge className="absolute top-3 left-3 bg-white/95 text-primary border-none font-bold text-[10px]">
                    {item.category}
                  </Badge>
                </div>
                <CardContent className="p-4 flex flex-col flex-grow">
                  <h4 className="font-bold text-sm text-slate-800 line-clamp-2 flex-grow">{item.title}</h4>
                  <div className="pt-4 border-t border-slate-100 flex justify-end gap-1.5 mt-4">
                    <Button 
                      onClick={() => handleOpenEditGallery(item)} 
                      variant="outline" 
                      size="icon" 
                      className="h-8 w-8 rounded-lg border-slate-200 text-[#0F3D5E] hover:bg-slate-50 cursor-pointer"
                    >
                      <Edit2 size={12} />
                    </Button>
                    <Button 
                      onClick={() => handleDeleteGallery(item)} 
                      variant="outline" 
                      size="icon" 
                      className="h-8 w-8 rounded-lg border-red-100 text-red-500 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 size={12} />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* TAB 5: WEBSITE CONTENT (CMS) SETTINGS */}
        {activeTab === 'settings' && (
          <Card className="border-none shadow-sm bg-white rounded-2xl max-w-3xl">
            <CardHeader className="border-b border-slate-100 py-6 px-8">
              <CardTitle className="text-lg font-bold text-primary">Global Website Content Settings</CardTitle>
              <CardDescription className="text-xs font-semibold">Change key banners, taglines, and contact details dynamically</CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleSaveSettings} className="space-y-6">
                
                {/* Hero Headline */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Homepage Hero Headline</label>
                  <Input 
                    value={settingsForm.heroHeadline}
                    onChange={(e) => setSettingsForm({ ...settingsForm, heroHeadline: e.target.value })}
                    className="h-12 bg-slate-50 border-slate-200 focus-visible:ring-accent rounded-xl font-semibold text-slate-800"
                    placeholder="E.g., Quality Plastic Tiles and Waterproofing Solutions"
                  />
                </div>

                {/* Hero Subheadline */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Homepage Hero Subheadline</label>
                  <Textarea 
                    value={settingsForm.heroSubheadline}
                    onChange={(e) => setSettingsForm({ ...settingsForm, heroSubheadline: e.target.value })}
                    className="bg-slate-50 border-slate-200 focus-visible:ring-accent rounded-xl min-h-[90px] text-xs font-semibold text-slate-700 leading-relaxed p-4"
                    placeholder="Enter short introductory paragraph for landing banner"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Primary Office Phone</label>
                    <Input 
                      value={settingsForm.phone}
                      onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                      className="h-11 bg-slate-50 border-slate-200 focus-visible:ring-accent rounded-xl font-semibold"
                    />
                  </div>

                  {/* Phone 2 */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Secondary / Support Phone</label>
                    <Input 
                      value={settingsForm.phone2}
                      onChange={(e) => setSettingsForm({ ...settingsForm, phone2: e.target.value })}
                      className="h-11 bg-slate-50 border-slate-200 focus-visible:ring-accent rounded-xl font-semibold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Primary Office Email</label>
                    <Input 
                      type="email"
                      value={settingsForm.email}
                      onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                      className="h-11 bg-slate-50 border-slate-200 focus-visible:ring-accent rounded-xl font-semibold"
                    />
                  </div>

                  {/* Email 2 */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Technical Sales Email</label>
                    <Input 
                      type="email"
                      value={settingsForm.email2}
                      onChange={(e) => setSettingsForm({ ...settingsForm, email2: e.target.value })}
                      className="h-11 bg-slate-50 border-slate-200 focus-visible:ring-accent rounded-xl font-semibold"
                    />
                  </div>
                </div>

                {/* Showroom address */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Main Showroom Address</label>
                  <Input 
                    value={settingsForm.address}
                    onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                    className="h-11 bg-slate-50 border-slate-200 focus-visible:ring-accent rounded-xl font-semibold text-slate-800"
                  />
                </div>

                {/* About Profile paragraph */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">About Page Corporate Profile</label>
                  <Textarea 
                    value={settingsForm.aboutText}
                    onChange={(e) => setSettingsForm({ ...settingsForm, aboutText: e.target.value })}
                    className="bg-slate-50 border-slate-200 focus-visible:ring-accent rounded-xl min-h-[140px] text-xs font-semibold text-slate-700 leading-relaxed p-4"
                  />
                </div>

                <Button type="submit" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white font-bold h-12 px-8 rounded-xl shadow-lg cursor-pointer">
                  <Save size={18} className="mr-1.5 inline" /> Save Settings Content
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

      </main>

      {/* MODAL 1: VIEW INQUIRY/QUOTE DETAILS */}
      <AnimatePresence>
        {selectedQuote && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden border border-slate-100"
            >
              <div className="bg-[#0F3D5E] text-white p-6 flex justify-between items-center">
                <div>
                  <span className="text-[10px] font-bold text-accent uppercase tracking-widest block mb-1">Quote Details</span>
                  <h3 className="text-xl font-black">{selectedQuote.name}</h3>
                </div>
                <Button 
                  onClick={() => setSelectedQuote(null)} 
                  variant="ghost" 
                  className="text-white/60 hover:text-white hover:bg-white/10 rounded-xl h-9 w-9 p-0 shrink-0 cursor-pointer"
                >
                  <X size={20} />
                </Button>
              </div>

              <div className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6 text-sm border-b border-slate-100 pb-6">
                  <div>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Email</h4>
                    <p className="font-bold text-slate-800 truncate">{selectedQuote.email}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Phone Number</h4>
                    <p className="font-bold text-slate-800">{selectedQuote.phone}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Category</h4>
                    <p className="font-semibold text-slate-800">
                      <Badge className="bg-primary/5 text-primary border-none shadow-none">{selectedQuote.productCategory}</Badge>
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Date Sent</h4>
                    <p className="font-bold text-slate-500">{selectedQuote.date}</p>
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Message Specifications</h4>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700 leading-relaxed min-h-[100px] whitespace-pre-wrap">
                    {selectedQuote.message}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
                  <div className="flex gap-2">
                    <Button 
                      onClick={() => handleUpdateQuoteStatus(selectedQuote.id, 'Contacted')}
                      disabled={selectedQuote.status === 'Contacted'}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold h-9 px-4 text-xs rounded-lg shadow-sm disabled:opacity-50 cursor-pointer"
                    >
                      Mark Contacted
                    </Button>
                    <Button 
                      onClick={() => handleUpdateQuoteStatus(selectedQuote.id, 'Completed')}
                      disabled={selectedQuote.status === 'Completed'}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-9 px-4 text-xs rounded-lg shadow-sm disabled:opacity-50 cursor-pointer"
                    >
                      Mark Completed
                    </Button>
                  </div>
                  <Button 
                    onClick={() => handleDeleteQuote(selectedQuote.id)}
                    variant="outline" 
                    className="border-red-100 text-red-500 hover:bg-red-50 font-bold h-9 px-4 text-xs rounded-lg cursor-pointer"
                  >
                    Delete Quote
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: PRODUCT CREATE / EDIT FORM */}
      <AnimatePresence>
        {isProductModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden border border-slate-100"
            >
              <div className="bg-[#0F3D5E] text-white p-6 flex justify-between items-center">
                <h3 className="text-xl font-black">{editingProduct ? 'Edit Catalog Product' : 'Add Catalog Product'}</h3>
                <Button 
                  onClick={() => setIsProductModalOpen(false)} 
                  variant="ghost" 
                  className="text-white/60 hover:text-white hover:bg-white/10 rounded-xl h-9 w-9 p-0 shrink-0 cursor-pointer"
                >
                  <X size={20} />
                </Button>
              </div>

              <form onSubmit={handleSaveProduct} className="p-8 space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  
                  {/* Name */}
                  <div className="col-span-2 space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 block">Product Name *</label>
                    <Input 
                      value={productForm.name}
                      onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                      placeholder="E.g., Interlocking Plastic Tiles"
                      className="h-11 bg-slate-50 border-slate-200 rounded-xl focus:border-accent"
                    />
                  </div>

                  {/* Category dropdown */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 block">Category *</label>
                    <select 
                      value={productForm.category}
                      onChange={(e) => setProductForm({ ...productForm, category: e.target.value, subCategory: e.target.value })}
                      className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-accent text-slate-700"
                    >
                      {categories.map((c, i) => (
                        <option key={i} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  {/* SubCategory */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 block">Sub-Category / Badge</label>
                    <Input 
                      value={productForm.subCategory}
                      onChange={(e) => setProductForm({ ...productForm, subCategory: e.target.value })}
                      placeholder="E.g., Heavy-Duty"
                      className="h-11 bg-slate-50 border-slate-200 rounded-xl"
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 block">Description *</label>
                  <Textarea 
                    value={productForm.description}
                    onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                    placeholder="Enter short public description describing uses and benefits..."
                    className="bg-slate-50 border-slate-200 rounded-xl min-h-[80px]"
                  />
                </div>

                {/* Features */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 block">Key Features (comma-separated list)</label>
                  <Input 
                    value={productForm.features}
                    onChange={(e) => setProductForm({ ...productForm, features: e.target.value })}
                    placeholder="E.g., High Elasticity, Non-Slip, Water-Resistant"
                    className="h-11 bg-slate-50 border-slate-200 rounded-xl"
                  />
                </div>

                {/* Coming Soon Checkbox */}
                <div className="flex items-center space-x-2 py-1">
                  <input 
                    type="checkbox" 
                    id="isComingSoon"
                    checked={productForm.isComingSoon} 
                    onChange={(e) => setProductForm({ ...productForm, isComingSoon: e.target.checked })}
                    className="h-4 w-4 rounded border-slate-300 text-accent focus:ring-accent accent-[#0f3d5e] cursor-pointer"
                  />
                  <label htmlFor="isComingSoon" className="text-xs font-bold text-slate-700 cursor-pointer select-none">
                    Mark Product as "Coming Soon"
                  </label>
                </div>

                {/* Image Selection / Upload */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 block">Product Image *</label>
                  <div className="flex gap-2">
                    <Input 
                      value={productForm.image}
                      onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                      placeholder="Image URL or Base64 data"
                      className="h-11 bg-slate-50 border-slate-200 rounded-xl text-xs flex-grow font-mono"
                    />
                    <label className="shrink-0 h-11 px-4 border border-dashed border-slate-300 hover:border-[#0F3D5E] text-slate-500 hover:text-[#0F3D5E] rounded-xl text-xs font-bold flex items-center justify-center cursor-pointer bg-slate-50 hover:bg-slate-100 transition-all">
                      From Device
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setProductForm(prev => ({ ...prev, image: reader.result as string }));
                              toast.success("Image loaded from device!");
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>
                  {productForm.image && (
                    <div className="mt-2 w-20 h-20 rounded-lg overflow-hidden border border-slate-100 bg-white flex items-center justify-center p-1">
                      <img src={productForm.image} alt="Preview" className="w-full h-full object-contain" />
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                  <Button 
                    type="button" 
                    onClick={() => setIsProductModalOpen(false)}
                    variant="ghost" 
                    className="rounded-xl h-11 px-5 text-slate-500 cursor-pointer"
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    className="bg-accent hover:bg-accent/90 text-white font-bold h-11 px-6 rounded-xl shadow-md cursor-pointer"
                  >
                    {editingProduct ? 'Save Changes' : 'Publish Product'}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 3: GALLERY CREATE / EDIT FORM */}
      <AnimatePresence>
        {isGalleryModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden border border-slate-100"
            >
              <div className="bg-[#0F3D5E] text-white p-6 flex justify-between items-center">
                <h3 className="text-xl font-black">{editingGallery ? 'Edit Gallery Photo' : 'Publish Installation Photo'}</h3>
                <Button 
                  onClick={() => setIsGalleryModalOpen(false)} 
                  variant="ghost" 
                  className="text-white/60 hover:text-white hover:bg-white/10 rounded-xl h-9 w-9 p-0 shrink-0 cursor-pointer"
                >
                  <X size={20} />
                </Button>
              </div>

              <form onSubmit={handleSaveGallery} className="p-8 space-y-5">
                
                {/* Title */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 block">Installation Title *</label>
                  <Input 
                    value={galleryForm.title}
                    onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                    placeholder="E.g., Commercial Roof Waterproofing Project"
                    className="h-11 bg-slate-50 border-slate-200 rounded-xl"
                  />
                </div>

                {/* Category dropdown */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 block">Project Category *</label>
                  <select 
                    value={galleryForm.category}
                    onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                    className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-accent text-slate-700 text-sm"
                  >
                    {categories.map((c, i) => (
                      <option key={i} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {/* Image URL / Device Upload */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 block">Installation Photo *</label>
                  <div className="flex gap-2">
                    <Input 
                      value={galleryForm.url}
                      onChange={(e) => setGalleryForm({ ...galleryForm, url: e.target.value })}
                      placeholder="Image URL or Base64 data"
                      className="h-11 bg-slate-50 border-slate-200 rounded-xl text-xs flex-grow font-mono"
                    />
                    <label className="shrink-0 h-11 px-4 border border-dashed border-slate-300 hover:border-[#0F3D5E] text-slate-500 hover:text-[#0F3D5E] rounded-xl text-xs font-bold flex items-center justify-center cursor-pointer bg-slate-50 hover:bg-slate-100 transition-all">
                      From Device
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setGalleryForm(prev => ({ ...prev, url: reader.result as string }));
                              toast.success("Installation photo loaded from device!");
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>
                  {galleryForm.url && (
                    <div className="mt-2 w-20 h-20 rounded-lg overflow-hidden border border-slate-100 bg-white flex items-center justify-center p-1">
                      <img src={galleryForm.url} alt="Preview" className="w-full h-full object-contain" />
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                  <Button 
                    type="button" 
                    onClick={() => setIsGalleryModalOpen(false)}
                    variant="ghost" 
                    className="rounded-xl h-11 px-5 text-slate-500 cursor-pointer"
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    className="bg-accent hover:bg-accent/90 text-white font-bold h-11 px-6 rounded-xl shadow-md cursor-pointer"
                  >
                    {editingGallery ? 'Save Details' : 'Publish to Gallery'}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Admin;