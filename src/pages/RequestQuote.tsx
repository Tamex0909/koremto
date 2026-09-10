import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, Send, MessageSquare, User, Building, ShieldCheck, ClipboardCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  productCategory: z.string().min(1, 'Please select a category'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

const RequestQuote = () => {
  const [searchParams] = useSearchParams();
  const paramCategory = searchParams.get('category') || '';
  const paramProduct = searchParams.get('product') || '';

  // Get categories from localStorage or default
  const storedCats = localStorage.getItem('koremto_categories');
  const categories: string[] = storedCats ? JSON.parse(storedCats) : [
    'Plastic Tiles',
    'Sika Waterproofing',
    'Adhesives',
    'Plastic Household',
    'Industrial Packaging'
  ];

  // Compose dynamic message if a specific product was clicked
  const defaultMessage = paramProduct 
    ? `I would like to request a professional quote for the product: "${paramProduct}". Please provide pricing, availability, and minimum order quantity.`
    : '';

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      productCategory: paramCategory || '',
      message: defaultMessage,
    },
  });

  // Keep form in sync if search params change dynamically
  useEffect(() => {
    if (paramCategory) {
      form.setValue('productCategory', paramCategory);
    }
    if (paramProduct) {
      form.setValue('message', defaultMessage);
    }
  }, [paramCategory, paramProduct]);

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    // Save in localStorage for admin panel
    const storedQuotes = JSON.parse(localStorage.getItem('koremto_quotes') || '[]');
    const newQuote = {
      id: Date.now(), // Unique ID
      name: data.name,
      email: data.email,
      phone: data.phone,
      productCategory: data.productCategory,
      message: data.message,
      status: 'Pending',
      date: new Date().toLocaleDateString()
    };
    
    storedQuotes.unshift(newQuote); // Put new requests at the top
    localStorage.setItem('koremto_quotes', JSON.stringify(storedQuotes));

    toast.success('Your quote request has been submitted successfully!', {
      description: 'Our technical sales team will review and contact you shortly.'
    });
    
    form.reset({
      name: '',
      email: '',
      phone: '',
      productCategory: '',
      message: ''
    });
  };

  return (
    <div className="pt-20 sm:pt-24 pb-14 sm:pb-20 bg-slate-50/50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Headline */}
          <div className="text-center mb-8 sm:mb-12">
            <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider mb-3 sm:mb-4">
              Get an Estimate
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-primary mb-3 sm:mb-4 tracking-tight">Request a Quote</h1>
            <p className="text-sm sm:text-lg text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
              Complete the quick form below. Our construction materials experts will compute an estimation tailored for your projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-start">
            
            {/* Left Info Panel */}
            <div className="md:col-span-1 space-y-4 sm:space-y-6">
              <div className="bg-primary text-white p-6 sm:p-8 rounded-2xl shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl" />
                <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-white relative z-10">Direct Response</h3>
                <div className="space-y-4 sm:space-y-6 relative z-10">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <Phone size={18} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-[10px] text-white/50 uppercase font-bold tracking-wider">Call Sales</p>
                      <p className="font-semibold text-sm">+251 911 223 344</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <Mail size={18} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-[10px] text-white/50 uppercase font-bold tracking-wider">Email Inquiry</p>
                      <p className="font-semibold text-sm">sales@koremto.com</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <MessageSquare size={18} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-[10px] text-white/50 uppercase font-bold tracking-wider">WhatsApp Line</p>
                      <p className="font-semibold text-sm">+251 911 223 344</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 sm:p-8 rounded-2xl border border-slate-100 shadow-xs">
                <h4 className="font-bold text-primary text-sm sm:text-base mb-2 sm:mb-3">Bulk Order Benefits</h4>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  For large-scale infrastructure, commercial developments, or real estate finishes, note "BULK QUANTITY" for special volume pricing discounts.
                </p>
                <div className="flex items-center gap-2 text-accent text-xs font-bold border-t border-slate-50 pt-4">
                  <ShieldCheck size={16} /> Guaranteeing Premium Quality
                </div>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="md:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-5 sm:p-8 md:p-10 rounded-2xl shadow-xs border border-slate-100"
              >
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 sm:space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      
                      {/* Name */}
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-slate-700 font-bold text-sm">Full Name</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <User className="absolute left-3.5 top-3 text-slate-400" size={18} />
                                <Input placeholder="Abebe Hailu" className="pl-11 h-12 bg-slate-50 border-slate-200 focus-visible:ring-primary rounded-xl font-medium" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {/* Phone */}
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-slate-700 font-bold text-sm">Phone Number</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Phone className="absolute left-3.5 top-3 text-slate-400" size={18} />
                                <Input placeholder="0911223344" className="pl-11 h-12 bg-slate-50 border-slate-200 focus-visible:ring-primary rounded-xl font-medium" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* Email */}
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-700 font-bold text-sm">Email Address</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Mail className="absolute left-3.5 top-3 text-slate-400" size={18} />
                              <Input placeholder="name@example.com" className="pl-11 h-12 bg-slate-50 border-slate-200 focus-visible:ring-primary rounded-xl font-medium" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Product Category dropdown */}
                    <FormField
                      control={form.control}
                      name="productCategory"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-700 font-bold text-sm">Category of Interest</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value || undefined}>
                            <FormControl>
                              <SelectTrigger className="h-12 bg-slate-50 border-slate-200 focus:ring-primary rounded-xl font-medium">
                                <SelectValue placeholder="Select a category..." />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="rounded-xl border-slate-100 shadow-xl bg-white">
                              {categories.map(cat => (
                                <SelectItem key={cat} value={cat} className="font-semibold text-slate-700 cursor-pointer">{cat}</SelectItem>
                              ))}
                              <SelectItem value="Multiple Categories" className="font-semibold text-slate-700 cursor-pointer">Multiple Categories / Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Details Message */}
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-slate-700 font-bold text-sm">Project Specifications</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Please describe your project (size, location, deadlines) and specify quantities required..." 
                              className="min-h-[140px] resize-none bg-slate-50 border-slate-200 focus-visible:ring-primary rounded-xl font-medium p-4" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-white font-bold h-13 text-base rounded-xl shadow-lg hover:shadow-accent/20 transition-all cursor-pointer">
                      Submit Estimation Request <Send className="ml-2 w-4 h-4" />
                    </Button>
                  </form>
                </Form>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestQuote;